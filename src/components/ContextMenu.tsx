import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Menu, MenuEntry } from '../engine/menu';
import type { MenuPoint } from './useMenuTrigger';

interface ContextMenuProps {
  menu: Menu;
  at: MenuPoint;
  onChoose: (entry: MenuEntry) => void;
  onClose: () => void;
}

const EDGE = 8;

/** A list of what can be done, at the pointer. Arrows move, Enter chooses, Escape or a press outside closes. */
export function ContextMenu({ menu, at, onChoose, onClose }: ContextMenuProps) {
  const box = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState({ left: at.x, top: at.y });
  const items = () => [...(box.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])];

  // Kept on the screen, however near the edge it was opened.
  useLayoutEffect(() => {
    const element = box.current;
    if (!element) return;
    const { width, height } = element.getBoundingClientRect();
    setPlace({
      left: Math.max(EDGE, Math.min(at.x, window.innerWidth - width - EDGE)),
      top: Math.max(EDGE, Math.min(at.y, window.innerHeight - height - EDGE)),
    });
  }, [at, menu.entries.length]);

  useEffect(() => {
    items()[0]?.focus({ preventScroll: true });
  }, [at]);

  useEffect(() => {
    const outside = (event: Event) => {
      if (!box.current?.contains(event.target as Node)) onClose();
    };
    document.addEventListener('pointerdown', outside, true);
    window.addEventListener('resize', onClose);
    return () => {
      document.removeEventListener('pointerdown', outside, true);
      window.removeEventListener('resize', onClose);
    };
  }, [onClose]);

  const back = () => {
    if (at.from.isConnected) at.from.focus({ preventScroll: true });
    onClose();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const all = items();
    const here = all.indexOf(document.activeElement as HTMLButtonElement);
    const go = (to: number) => all[(to + all.length) % all.length]?.focus();
    if (event.key === 'ArrowDown') go(here + 1);
    else if (event.key === 'ArrowUp') go(here - 1);
    else if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(all.length - 1);
    else if (event.key === 'Escape' || event.key === 'Tab') back();
    else return;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div
      ref={box}
      className="menu"
      role="menu"
      aria-label={menu.title}
      style={place}
      onKeyDown={onKeyDown}
      onContextMenu={(event) => event.preventDefault()}
    >
      <p className="menu__title" role="presentation">
        {menu.title}
        {menu.note && <span className="menu__note"> · {menu.note}</span>}
      </p>
      {menu.entries.map((entry) => (
        <button
          key={entry.label}
          type="button"
          role="menuitem"
          tabIndex={-1}
          onClick={() => {
            back();
            onChoose(entry);
          }}
        >
          {entry.label}
        </button>
      ))}
    </div>
  );
}
