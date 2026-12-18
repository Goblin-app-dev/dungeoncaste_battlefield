import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { createGame, type Game } from '../engine/game';
import { parseCommand } from '../engine/interpreter';
import { emptyRecords } from '../engine/records';
import type { Stats } from '../models/stats';
import {
  CLOSED_ELSEWHERE,
  CLOSED_REFUSED,
  SERVER_PORT,
  type CharacterSummary,
  type ClientMessage,
  type Company,
  type Entry,
  type ServerMessage,
} from '../net/protocol';
import { afterUpdate } from '../net/update';
import type { StoredRecords } from '../storage/records';
import type { UseGame } from './useGame';

const RETRY_MS = 3000;

export interface OnlineGame extends UseGame {
  company: Company;
  /** Why there is nothing to show yet, or no more to come. */
  trouble: string | null;
  /** What has just been done to the account. */
  notice: string | null;
  /** Who is being played, or nobody while one is chosen. */
  character: string | null;
  /** Who can be chosen, once the server has said. */
  characters: CharacterSummary[] | null;
  enter: (name: string) => void;
  create: (name: string, portrait: string, stats: Stats) => void;
  erase: (name: string) => void;
  changePassword: (old: string, password: string) => void;
}

/** The built game comes from the game server itself. While developing, Vite serves the page. */
function serverAddress(): string {
  const { protocol, hostname, host } = window.location;
  return `${protocol === 'https:' ? 'wss' : 'ws'}://${import.meta.env.DEV ? `${hostname}:${SERVER_PORT}` : host}`;
}

/**
 * The same shape as `useGame`, but the server runs the game. This only sends
 * what was typed and draws the state that comes back.
 */
export function useOnline(
  entry: Entry,
  /** The character from before a reload. */
  before: string | null,
  onPass: (name: string, token: string, character: string | null) => void,
  onRefused: (reason: string) => void,
  /** The server has taken the character out of the world. */
  onLeft: () => void,
): OnlineGame {
  /** How to come in next time: the token, once there is one. */
  const pass = useRef(entry);
  const told = useRef({ onPass, onRefused, onLeft });
  told.current = { onPass, onRefused, onLeft };
  /** Who to go back to when the connection returns. */
  const playing = useRef(before);
  const [character, setCharacter] = useState(before);
  const [characters, setCharacters] = useState<CharacterSummary[] | null>(null);
  const game = useRef<Game | null>(null);
  if (game.current === null) game.current = createGame();
  const socket = useRef<WebSocket | null>(null);
  const [revision, bump] = useReducer((value: number) => value + 1, 0);
  const [ready, setReady] = useState(false);
  const [trouble, setTrouble] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [records, setRecords] = useState<StoredRecords>({ paused: false, book: emptyRecords() });
  const [company, setCompany] = useState<Company>({ here: [], online: [], group: [] });

  useEffect(() => {
    let retry: number | undefined;
    let stopped = false;
    let inside = false;

    const receive = (message: ServerMessage) => {
      if (message.type === 'refused') {
        if (inside) setTrouble(message.reason);
        else told.current.onRefused(message.reason);
        return;
      }
      if (message.type === 'left') {
        told.current.onLeft();
        return;
      }
      if (message.type === 'welcome') {
        pass.current = { name: message.name, how: 'token', token: message.token };
        told.current.onPass(message.name, message.token, playing.current);
        setCharacters(message.characters);
        setTrouble(null);
        setNotice(message.notice ?? null);
        if (playing.current) {
          socket.current?.send(
            JSON.stringify({ type: 'enter', name: playing.current } satisfies ClientMessage),
          );
        }
        return;
      }
      if (message.type === 'unavailable') {
        playing.current = null;
        setCharacter(null);
        setTrouble(message.reason);
        setNotice(null);
        return;
      }
      if (message.type === 'entered') {
        inside = true;
        playing.current = message.name;
        setCharacter(message.name);
        setTrouble(null);
        const { current } = pass;
        if (current.how === 'token') told.current.onPass(current.name, current.token, message.name);
        return;
      }
      const { world, state } = game.current!;
      game.current = { world, state: afterUpdate(world, state, message) };
      setCompany(message.company);
      if (message.records) setRecords(message.records);
      setTrouble(null);
      setReady(true);
      bump();
    };

    const connect = () => {
      const ws = new WebSocket(serverAddress());
      socket.current = ws;
      inside = false;
      ws.onopen = () => ws.send(JSON.stringify({ type: 'join', ...pass.current } satisfies ClientMessage));
      ws.onmessage = (event) => {
        if (stopped) return;
        try {
          receive(JSON.parse(String(event.data)) as ServerMessage);
        } catch (error) {
          // One malformed frame must not take the page's connection handling down with it.
          console.error('Could not read a message from the game server:', error);
        }
      };
      ws.onclose = (event) => {
        if (stopped) return;
        setReady(false);
        // The server said why, and asking again would not change its answer.
        if (event.code === CLOSED_ELSEWHERE || event.code === CLOSED_REFUSED) return;
        setTrouble('The game server is not answering. Trying again…');
        retry = window.setTimeout(connect, RETRY_MS);
      };
    };
    connect();

    return () => {
      stopped = true;
      window.clearTimeout(retry);
      socket.current?.close();
    };
  }, []);

  const send = useCallback((message: ClientMessage) => {
    if (socket.current?.readyState === WebSocket.OPEN) socket.current.send(JSON.stringify(message));
  }, []);

  const play = useCallback<UseGame['play']>((input) => {
    send({ type: 'play', input });
    // Only so that "inventory" and the like turn to their panel at once.
    const parsed = parseCommand(input, game.current!.world, game.current!.state);
    return {
      entries: [],
      ...(parsed.kind === 'meta' ? { meta: parsed.command } : {}),
      moved: false,
      gameOver: false,
    };
  }, [send]);

  return {
    game: game.current,
    log: game.current.state.log,
    play,
    moveUnit: (unitId, col, row) => send({ type: 'move', unitId, col, row }),
    closeBattlefield: () => send({ type: 'dismiss' }),
    setMode: (mudCombat: boolean) => send({ type: 'mode', mudCombat }),
    tick: () => null,
    reset: () => undefined,
    saveNow: async () => undefined,
    refresh: bump,
    revision,
    ready,
    fresh: false,
    savedAt: null,
    saveFailed: false,
    storageName: 'the server',
    records,
    resetRecords: () => send({ type: 'records', order: 'reset' }),
    pauseRecords: (paused) => send({ type: 'records', order: paused ? 'pause' : 'resume' }),
    company,
    trouble,
    notice,
    character,
    characters,
    enter: (name) => send({ type: 'enter', name }),
    create: (name, portrait, stats) => send({ type: 'create', name, portrait, stats }),
    erase: (name) => send({ type: 'erase', name }),
    changePassword: (old, password) => send({ type: 'password', old, password }),
  };
}
