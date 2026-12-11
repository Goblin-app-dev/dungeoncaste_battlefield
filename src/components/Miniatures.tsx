import { miniatureXp } from '../models/character';
import { levelProgress } from '../models/progression';
import type { GameState, World } from '../models/types';
import { Portrait } from './Portrait';

interface MiniaturesProps {
  world: World;
  state: GameState;
  onCommand: (command: string) => void;
}

/** Apart from the rest of the pack, because together they are the next level. */
export function Miniatures({ world, state, onCommand }: MiniaturesProps) {
  const { character } = state;
  const held = character.inventory.flatMap(({ itemId, qty }) => {
    const item = world.items[itemId];
    return item?.miniature
      ? [{ item, mobId: item.id.replace(/^miniature-/, ''), qty, eachXp: item.miniature.xp, xp: item.miniature.xp * qty }]
      : [];
  });
  const total = miniatureXp(world, character);
  const { current, needed } = levelProgress(character);
  const short = needed - current - total;
  const taken = world.locations[state.locationId]?.objects.some((id) => world.objects[id]?.actions.includes('offer'));
  return (
    <section className="mini-panel" aria-labelledby="miniatures-title">
      <div className="mini-panel__head">
        <h3 id="miniatures-title" className="etched-head">
          Miniatures ({held.reduce((sum, entry) => sum + entry.qty, 0)})
        </h3>
        <span className="mini-panel__total" title={short > 0 ? `${short} more XP needed for next level` : 'Enough for next level!'}>
          {total > 0 ? `+${total} XP` : '0 XP'}
        </span>
      </div>
      {held.length === 0 ? (
        <p className="muted mini-panel__empty">
          None yet. Defeated foes leave bound miniatures — offer them at the temple altar for XP.
        </p>
      ) : (
        <>
          <ul className="mini-grid" aria-label="Held miniatures">
            {held.map(({ item, mobId, qty, eachXp, xp }) => (
              <li
                key={item.id}
                className="mini-tile"
                title={`${item.name}\n${eachXp} XP each · ${xp} XP total (bound — offer at temple altar)`}
              >
                <Portrait of="mobs" id={mobId} name={item.name} />
                <span className="mini-tile__qty">×{qty}</span>
              </li>
            ))}
          </ul>
          {taken && (
            <button type="button" className="is-primary mini-panel__offer" onClick={() => onCommand('offer miniatures')}>
              Offer all for +{total} XP
            </button>
          )}
        </>
      )}
    </section>
  );
}
