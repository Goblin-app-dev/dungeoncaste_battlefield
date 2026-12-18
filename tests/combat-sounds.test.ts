import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ARROW_HIT_EVENT,
  CombatSoundQueue,
  playFightMusic,
  playSound,
  savedFightMusic,
  setFightMusicEnabled,
  stopFightMusic,
  warmFightMusic,
  type SoundCue,
} from '../src/app/sound';

const played: string[] = [];
const events: { type: string; detail: unknown }[] = [];
const audioInstances = new Map<string, FakeAudio>();

class FakeAudio {
  paused = true;
  ended = false;
  preload = '';
  volume = 1;
  currentTime = 0;

  constructor(readonly src: string) {
    audioInstances.set(src, this);
  }

  load(): void {}

  play(): Promise<void> {
    played.push(this.src);
    this.paused = false;
    return Promise.resolve();
  }

  pause(): void {
    this.paused = true;
  }
}

class FakeCustomEvent<T> {
  detail: T;

  constructor(readonly type: string, init?: { detail?: T }) {
    this.detail = init?.detail as T;
  }
}

const choices: { cue: SoundCue; random: number; src: string; impactMs?: number }[] = [
  { cue: 'arrowHit', random: 0, src: '/audio/arrow-hit.mp3', impactMs: 2450 },
  { cue: 'arrowHit', random: 0.34, src: '/audio/arrow-target-impact.mp3', impactMs: 0 },
  { cue: 'arrowHit', random: 0.67, src: '/audio/arrow-shot.mp3', impactMs: 400 },
  { cue: 'hit', random: 0.8, src: '/audio/violent-sword-slice.mp3' },
  { cue: 'hit', random: 0.99, src: '/audio/freesound-sword-hit.mp3' },
  { cue: 'miss', random: 0, src: '/audio/miss-sword-swing.mp3' },
  { cue: 'miss', random: 0.17, src: '/audio/miss-sword-sound-2.mp3' },
  { cue: 'miss', random: 0.34, src: '/audio/miss-sword-sound-3.mp3' },
  { cue: 'miss', random: 0.5, src: '/audio/miss-sword-slice-2.mp3' },
  { cue: 'miss', random: 0.67, src: '/audio/miss-sword-slice-3.mp3' },
  { cue: 'miss', random: 0.99, src: '/audio/violent-sword-slice.mp3' },
  { cue: 'block', random: 0.99, src: '/audio/miss.mp3' },
  { cue: 'parry', random: 0.99, src: '/audio/parry-sword-hit.mp3' },
  { cue: 'crit', random: 0.99, src: '/audio/critical-katana.mp3' },
];

describe('combat sound variations', () => {
  beforeEach(() => {
    played.length = 0;
    events.length = 0;
    audioInstances.clear();
    vi.stubGlobal('Audio', FakeAudio);
    vi.stubGlobal('CustomEvent', FakeCustomEvent);
    vi.stubGlobal('window', {
      dispatchEvent: (event: FakeCustomEvent<unknown>) => {
        events.push(event);
        return true;
      },
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it.each(choices)('randomly plays $src for $cue', ({ cue, random, src, impactMs }) => {
    vi.spyOn(Math, 'random').mockReturnValue(random);

    playSound(cue, true);

    expect(played.at(-1)).toBe(src);
    if (cue === 'arrowHit') {
      expect(events.at(-1)).toMatchObject({ type: ARROW_HIT_EVENT, detail: impactMs });
    }
  });

  it('does not use the block-only miss clip for melee misses', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99);
    playSound('miss', true);

    expect(played.at(-1)).not.toBe('/audio/miss.mp3');
  });

  it('waits for the grid before playing the initiating attack and preserves cue order', () => {
    const queue = new CombatSoundQueue();
    vi.spyOn(Math, 'random').mockReturnValueOnce(0.99).mockReturnValueOnce(0);

    queue.play('hit', true, false);
    queue.play('miss', true, false);
    expect(played).toEqual([]);

    queue.flush(true);
    expect(played).toEqual(['/audio/freesound-sword-hit.mp3', '/audio/miss-sword-swing.mp3']);
    queue.flush(true);
    expect(played).toHaveLength(2);
  });

  it('remembers the separate Fight Music preference', () => {
    const values = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    });

    expect(savedFightMusic()).toBe(true);
    setFightMusicEnabled(false);
    expect(savedFightMusic()).toBe(false);
    setFightMusicEnabled(true);
    expect(savedFightMusic()).toBe(true);
  });

  it('preloads and plays Fight Music only when enabled', () => {
    warmFightMusic();
    playFightMusic(false);
    expect(played).toEqual([]);

    playFightMusic(true);
    expect(played).toEqual(['/audio/fight-music.mp3']);
    const music = audioInstances.get('/audio/fight-music.mp3');
    expect(music?.paused).toBe(false);
    if (music) music.currentTime = 2;
    stopFightMusic();
    expect(music?.paused).toBe(true);
    expect(music?.currentTime).toBe(0);
  });
});
