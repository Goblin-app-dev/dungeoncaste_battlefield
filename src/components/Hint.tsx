import { useState, type FocusEvent, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { SkillHelp } from '../engine/skillHelp';

const WIDTH = 360;

/** A box beside whatever is pointed at or focused. The page is its parent, so no panel clips it. */
export function useHint() {
  const [hint, setHint] = useState<{ title: string; help: SkillHelp; x: number; y: number; up: boolean } | null>(null);
  const on = (title: string, help: () => SkillHelp) => {
    const show = (event: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>) => {
      const box = event.currentTarget.getBoundingClientRect();
      const up = box.top > window.innerHeight / 2;
      const x = Math.max(8, Math.min(window.innerWidth - WIDTH - 8, box.left + 24));
      setHint({ title, help: help(), x, y: up ? window.innerHeight - box.top + 4 : box.bottom + 4, up });
    };
    const hide = () => setHint(null);
    return { onMouseEnter: show, onMouseLeave: hide, onFocus: show, onBlur: hide };
  };
  const box: ReactNode = hint
    ? createPortal(
        <div className="skill-tip" role="tooltip" style={{ left: hint.x, width: WIDTH, [hint.up ? 'bottom' : 'top']: hint.y }}>
          <h4>{hint.title}</h4>
          <p>{hint.help.about}</p>
          <HelpNumbers help={hint.help} />
        </div>,
        document.body,
      )
    : null;
  return { on, box };
}

export function HelpNumbers({ help }: { help: SkillHelp }) {
  return (
    <dl className="skill-tip__numbers">
      {help.numbers.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
