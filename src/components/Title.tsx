import { useEffect, useRef, useState } from 'react';
import { CREATORS, CREDITS, LICENCE } from '../data/credits';
import { APP_BUILD_LABEL } from '../version';

const BANNER = String.raw`
 ____   _   _  _   _   ____  _____   ___   _   _   ____     _     ____   _____  _____
|  _ \ | | | || \ | | / ___|| ____| / _ \ | \ | | / ___|   / \   / ___| |_   _|| ____|
| | | || | | ||  \| || |  _ |  _|  | | | ||  \| || |      / _ \  \___ \   | |  |  _|
| |_| || |_| || |\  || |_| || |___ | |_| || |\  || |___  / ___ \  ___) |  | |  | |___
|____/  \___/ |_| \_| \____||_____| \___/ |_| \_| \____|/_/   \_\|____/   |_|  |_____|
`.slice(1, -1);

/** The first thing seen. The banner shrinks with the window, and everything else is text that wraps. */
export function Title({ onAwaken }: { onAwaken: () => void }) {
  const [credits, setCredits] = useState(false);
  const awaken = useRef<HTMLButtonElement>(null);
  useEffect(() => awaken.current?.focus(), []);
  useEffect(() => {
    const wake = (event: KeyboardEvent) => {
      // Shortcuts, moving about with Tab, and the credits' own buttons are left alone.
      if (event.ctrlKey || event.altKey || event.metaKey || event.repeat) return;
      if (['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'CapsLock', 'Escape'].includes(event.key) || /^F\d+$/.test(event.key)) return;
      if (event.target instanceof Element && event.target.closest('.title__credits')) return;
      event.preventDefault();
      onAwaken();
    };
    window.addEventListener('keydown', wake);
    return () => window.removeEventListener('keydown', wake);
  }, [onAwaken]);
  return (
    <div
      className="title-stage"
      onClick={(event) => {
        if (!(event.target as Element).closest('.title__credits')) onAwaken();
      }}
    >
      <img className="title-stage__bg" src="/images/title-gate.jpg" alt="" aria-hidden="true" />
      <main className="title">
      <h1 className="title__banner" aria-label="DungeonCaste">
        <pre aria-hidden="true">{BANNER}</pre>
      </h1>
      <p className="title__sector">[ Anomaly containment sector: dungeon group 10023 ]</p>
      <p className="title__line">“The timeline shifted. The monocle vanished. You remembered.”</p>
      <section className="title__notice" aria-labelledby="title-notice">
        <h2 id="title-notice">Reality revision detected</h2>
        <ul>
          <li>Cornucopia: missing</li>
          <li>West Berlin zone: artillery active</li>
          <li>Cuba (1961): annexed</li>
          <li>Subject status: unrevised anomaly</li>
        </ul>
      </section>
      <p className="title__system">
        [ System override: containment protocol active ]
        <br />[ Assigned wing: calibration wing 10023 ]
      </p>
      {/* The press is heard by the stage around it. */}
      <button ref={awaken} type="button" className="title__awaken">
        Press any key or click to awaken…
      </button>
      <footer className="title__credits">
        {(credits ? CREDITS : CREATORS).map((line) => (
          <p key={line}>{line}</p>
        ))}
        <p>
          <button type="button" aria-expanded={credits} onClick={() => setCredits((open) => !open)}>
            {credits ? 'Fewer credits' : 'All credits'}
          </button>{' '}
          <a href={LICENCE} target="_blank" rel="noreferrer">
            Their licence
          </a>{' '}
          <span className="app-header__version" title={`Build ${APP_BUILD_LABEL}`}>
            Build {APP_BUILD_LABEL}
          </span>
        </p>
      </footer>
      </main>
    </div>
  );
}
