import type { MenuWho } from '../engine/menu';
import type { Company } from '../net/protocol';
import type { MenuTrigger } from './useMenuTrigger';

interface CompanyBarProps {
  company: Company;
  onCommand: (command: string) => void;
  menu: MenuTrigger<MenuWho>;
  /** Their portraits already stand in the room picture (Layout 2). */
  hideHere?: boolean;
}

/** Who is about, always in sight above the command box: the room, away groupmates, and offers. */
export function CompanyBar({ company, onCommand, menu, hideHere = false }: CompanyBarProps) {
  const { group, offer } = company;
  const here = hideHere ? [] : company.here;
  const away = group.filter((member) => !member.near);
  if (here.length === 0 && away.length === 0 && !offer) return null;
  return (
    <section className="company" aria-label="Company">
      {(here.length > 0 || away.length > 0) && (
        <p className="company__room">
          {here.length > 0 && (
            <span className="company__here">
              Here:
              {here.map((each) => (
                <button
                  key={each.name}
                  type="button"
                  title={`${each.name}: what you can do`}
                  // A plain click opens the same menu: the name alone does nothing else.
                  onClick={(event) => event.currentTarget.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true }))}
                  {...menu({ kind: 'player', name: each.name })}
                >
                  {each.name}
                </button>
              ))}
            </span>
          )}
          {away.length > 0 && (
            <span className="company__away">
              Group away: {away.map((member) => `${member.name}${member.leads ? ' ★' : ''} (${member.place})`).join(', ')}
            </span>
          )}
        </p>
      )}
      {offer && (
        <p className="company__offer">
          {offer}
          <button type="button" onClick={() => onCommand('accept')}>
            Accept
          </button>
          <button type="button" onClick={() => onCommand('decline')}>
            Decline
          </button>
        </p>
      )}
    </section>
  );
}
