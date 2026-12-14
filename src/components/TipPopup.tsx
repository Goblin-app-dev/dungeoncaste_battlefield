import { useState } from 'react';
import type { Tip } from '../engine/tips';
import { Dialog } from './Dialog';

const key = (name: string) => `dungeoncaste-tips:${name}`;
// The name before the game was renamed, so that nobody is shown every tip again.
const oldKey = (name: string) => `dungeonbound-tips:${name}`;

function read(name: string): string[] {
  try {
    const kept = JSON.parse((localStorage.getItem(key(name)) ?? localStorage.getItem(oldKey(name))) ?? '[]') as unknown;
    return Array.isArray(kept) ? kept.filter((each): each is string => typeof each === 'string') : [];
  } catch {
    return [];
  }
}

/** Which tips this character has been shown, in this browser. */
export function useSeenTips(name: string) {
  const [, redraw] = useState(0);
  const write = (seen: string[]) => {
    try {
      localStorage.setItem(key(name), JSON.stringify(seen));
    } catch {
      // Without somewhere to keep it, a tip may be shown again.
    }
    redraw((count) => count + 1);
  };
  return {
    seen: new Set(read(name)),
    see: (id: string) => write([...read(name), id]),
    forget: () => write([]),
  };
}

export function TipPopup(props: { tip: Tip; onClose: () => void; onSkip: () => void; onOff: () => void }) {
  const { tip, onClose, onSkip, onOff } = props;
  return (
    <Dialog className="tip-popup" labelledBy="tip-title" onClose={onClose}>
      <h2 id="tip-title">{tip.title}</h2>
      {tip.lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <div className="dialog__actions">
        <button type="button" className="is-primary" autoFocus onClick={onClose}>
          Got it
        </button>
        {/* Put off: it is offered again another day. */}
        <button type="button" onClick={onSkip}>
          Skip
        </button>
        <button type="button" onClick={onOff}>
          No more tips
        </button>
      </div>
    </Dialog>
  );
}
