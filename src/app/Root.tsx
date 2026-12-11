import { useState } from 'react';
import { CharacterSelect } from '../components/CharacterSelect';
import { SignIn } from '../components/SignIn';
import { Title } from '../components/Title';
import type { Entry } from '../net/protocol';
import { App } from './App';
import { useGame } from './useGame';
import { useOnline } from './useOnline';

/** Kept for the tab, not the browser, so two tabs can be two people. Never the password. */
const KEY = 'watchtower-online';

interface Pass {
  entry: Entry;
  character: string | null;
}

function stored(): Pass | null {
  try {
    const { name, token, character } = JSON.parse(sessionStorage.getItem(KEY) ?? '{}') as Record<string, unknown>;
    if (typeof name !== 'string' || typeof token !== 'string') return null;
    return {
      entry: { name, how: 'token', token },
      character: typeof character === 'string' ? character : null,
    };
  } catch {
    return null;
  }
}

function Alone(props: { onSignIn: () => void; onQuit: () => void; startNew: boolean }) {
  return <App session={useGame()} {...props} />;
}

interface TogetherProps {
  pass: Pass;
  onLeave: () => void;
  /** Back to choosing a character, still signed in. */
  onSwitch: () => void;
  onRefused: (reason: string) => void;
}

function Together({ pass, onLeave, onSwitch, onRefused }: TogetherProps) {
  const session = useOnline(
    pass.entry,
    pass.character,
    (name, token, character) => sessionStorage.setItem(KEY, JSON.stringify({ name, token, character })),
    onRefused,
    onSwitch,
  );
  if (!session.character) {
    return (
      <CharacterSelect
        characters={session.characters}
        trouble={session.trouble}
        notice={session.notice}
        onEnter={session.enter}
        onCreate={session.create}
        onErase={session.erase}
        onPassword={session.changePassword}
        onSignOut={onLeave}
      />
    );
  }
  return (
    <App
      session={session}
      online={{ company: session.company, trouble: session.trouble, onLeave, onSwitch }}
    />
  );
}

/** The title, signing in, choosing a character, and the game. A page that is still signed in skips the password, and nothing else. */
export function Root() {
  const [awake, setAwake] = useState(false);
  /** Playing in this browser only: carrying on, or with a new character. */
  const [alone, setAlone] = useState<false | 'on' | 'new'>(false);
  const [pass, setPass] = useState(() => {
    const before = stored();
    return before && { ...before, character: null };
  });
  /** A new number is a new connection, which begins with choosing. */
  const [visit, setVisit] = useState(0);
  const [refused, setRefused] = useState<string | null>(null);
  const leave = (reason: string | null) => {
    sessionStorage.removeItem(KEY);
    setRefused(reason);
    setPass(null);
  };
  const choose = () => {
    const now = stored();
    setPass(now && { ...now, character: null });
    setVisit((count) => count + 1);
  };
  if (!awake) return <Title onAwaken={() => setAwake(true)} />;
  if (pass) {
    return <Together key={visit} pass={pass} onLeave={() => leave(null)} onSwitch={choose} onRefused={leave} />;
  }
  if (alone) {
    // Back to the title, with the game saved where it was left.
    const quit = () => {
      setAlone(false);
      setAwake(false);
    };
    return <Alone startNew={alone === 'new'} onSignIn={() => setAlone(false)} onQuit={quit} />;
  }
  return (
    <SignIn
      onJoin={(entry) => {
        setRefused(null);
        setPass({ entry, character: null });
      }}
      onAlone={(fresh) => setAlone(fresh ? 'new' : 'on')}
      refused={refused}
    />
  );
}
