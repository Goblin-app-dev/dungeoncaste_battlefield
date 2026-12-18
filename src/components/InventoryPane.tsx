import { known } from '../engine/lore';
import { rarityClass } from '../engine/gearGen';
import { combatNumbers, gearPreview, tenth } from '../engine/gearStats';
import { itemLabels } from '../engine/itemNames';
import { gearText } from '../engine/describe';
import { savings } from '../engine/bank';
import { goodsText, purse } from '../engine/shop';
import { EQUIP_SLOTS, attributeValue, spareQty } from '../models/character';
import { suitTotal } from '../models/cards';
import { pipCardSrc } from '../data/cardIcons';
import { COINS, SLOT_LABELS, guards, handWeapon, heldShield, inUse, money, sellPrice, slotsFor, wearTrouble, placesFor } from '../models/gear';
import { lockedCards } from '../models/royals';
import type { EquipSlot, GameState, ItemDefinition, World } from '../models/types';
import type { Neighbour } from '../net/protocol';
import { Coins } from './Coins';
import { Icon, ItemIcon, ItemIconById, iconForItem, toneForItem } from './Icons';
import { Miniatures } from './Miniatures';
import type { HoverItem } from './ItemTooltip';
import type { DragPayload } from './useItemDrag';

/** Returns true if equipping this item improves net combat stats over the current slot (or fills an empty slot). */
export function isGearUpgrade(world: World, state: GameState, item: ItemDefinition): boolean {
  if (!item.slot || wearTrouble(state.character, item)) return false;
  const slots = slotsFor(item.slot);
  if (slots.some((slot) => !state.character.equipment[slot])) return true;
  const rows = gearPreview(world, state, [item]);
  if (rows.length === 0) return false;
  const better = rows.filter((row) => row.better).length;
  const worse = rows.length - better;
  return better > 0 && better >= worse;
}

/** Exact anatomical Paper-Doll slot positions inside the 390×420 aspect-locked silhouette canvas (Mockup #3). */
const DOLL_SLOTS: { slot: EquipSlot; label: string; x: number; y: number }[] = [
  { slot: 'head', label: 'Head', x: 167, y: 16 },
  { slot: 'neck', label: 'Neck', x: 240, y: 42 },
  { slot: 'arms', label: 'Arms', x: 78, y: 78 },
  { slot: 'body', label: 'Body', x: 256, y: 108 },
  { slot: 'weapon', label: 'Weapon', x: 16, y: 146 },
  { slot: 'shield', label: 'Shield', x: 318, y: 146 },
  { slot: 'wrist', label: 'Wrist', x: 78, y: 196 },
  { slot: 'hands', label: 'Hands', x: 16, y: 228 },
  { slot: 'waist', label: 'Waist', x: 256, y: 204 },
  { slot: 'ring', label: 'Ring 1', x: 78, y: 276 },
  { slot: 'ring2', label: 'Ring 2', x: 256, y: 276 },
  { slot: 'legs', label: 'Legs', x: 112, y: 344 },
  { slot: 'feet', label: 'Feet', x: 222, y: 344 },
  { slot: 'trinket', label: 'Trinket', x: 318, y: 344 },
  { slot: 'ranged', label: 'Ranged', x: 16, y: 80 },
];

interface InventoryPaneProps {
  world: World;
  state: GameState;
  onCommand: (command: string) => void;
  onInspect: (itemId: string) => void;
  onHoverItem?: (hover: HoverItem | null) => void;
  nearbyPlayers?: Neighbour[];
  pickUp: (payload: DragPayload) => (event: React.PointerEvent<HTMLElement>) => void;
  wasDragged: () => boolean;
  draggingSlot?: EquipSlot;
  fighting?: boolean;
}

/** Tab 4 (Inventory & Equipment): Aspect-locked anatomical 14-slot Paper-Doll + Miniatures + Combat Summary + Bag Grid (Mockup #3). */
export function InventoryPane({
  world,
  state,
  onCommand,
  onInspect,
  onHoverItem,
  nearbyPlayers: _nearbyPlayers = [],
  pickUp,
  wasDragged,
  draggingSlot,
  fighting = false,
}: InventoryPaneProps) {
  const { character } = state;
  const coins = purse(state);
  const banked = savings(state);
  const nums = combatNumbers(world, state);
  const shield = heldShield(world, character);
  const might = attributeValue(world, character, 'might');
  const precision = attributeValue(world, character, 'precision');
  const agility = attributeValue(world, character, 'agility');
  const wits = attributeValue(world, character, 'wits');
  const clubsPct = suitTotal(character, 'clubs');
  const diamondsPct = suitTotal(character, 'diamonds');
  const spadesPct = suitTotal(character, 'spades');
  const lockedRoyals = lockedCards(character);
  const weaponItem = handWeapon(world, character);
  const defenceGear = EQUIP_SLOTS.flatMap((slot) => {
    const id = character.equipment[slot];
    const item = id && inUse(character, slot) ? world.items[id] : undefined;
    if (!item) return [];
    const g = guards(item);
    if (!g.soak && !g.evasion) return [];
    return [{ slot, name: known(item).shortName, soak: g.soak, evasion: g.evasion }];
  });
  const attrHit = tenth(precision * 0.6);
  const otherHit = tenth(nums.toHit - attrHit);
  const otherDmg = tenth(nums.bonus - might - clubsPct);
  const attrEv = tenth(agility * 0.4);
  const otherEv = tenth(nums.evasion - attrEv - spadesPct - nums.gearEvasion);
  const otherSoak = tenth(nums.soak - diamondsPct - nums.gearSoak);

  // Worked out every render: the engine changes state and character in place, so a memo on them would go stale.
  const packEntries = character.inventory
    .map((entry) => {
      const item = world.items[entry.itemId];
      if (!item || item.miniature || item.id === COINS) return null;
      const spare = spareQty(character, item);
      if (spare <= 0) return null;
      return {
        item,
        qty: spare,
        bound: Boolean(entry.outcasteBound),
        upgrade: isGearUpgrade(world, state, item),
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const labels = itemLabels(world, character);
  const callOf = (item: ItemDefinition) => labels.get(item.id) ?? item.name.toLowerCase();
  /** The full name as read, with its number where two would read alike. */
  const titleOf = (item: ItemDefinition) => known(item).name + (labels.get(item.id)?.match(/ \d+$/)?.[0] ?? '');

  const compatibleSlots = draggingSlot ? slotsFor(draggingSlot) : [];

  return (
    <div className="character__pane inv-pane">
      {/* Main 2-column Mockup #3 layout: Left = Aspect-locked Paper-Doll + Miniatures, Right = Combat Summary + Toolbar + Bag Grid */}
      <div className="inv-layout inv-layout--mockup">
        <div className="inv-left">
          <section className="paperdoll-stage" aria-label="Equipped paper-doll">
            <div className="paperdoll-canvas">
              <svg className="paperdoll-bg-svg" viewBox="0 0 390 420" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                <circle cx="195" cy="204" r="126" className="pd-ring-outer" />
                <circle cx="195" cy="204" r="94" className="pd-ring-inner" />
                <line x1="195" y1="24" x2="195" y2="396" className="pd-axis" />
                <line x1="56" y1="204" x2="334" y2="204" className="pd-axis" />
                <g className="pd-connectors">
                  {/* Head -> crown */}
                  <line x1="197" y1="77" x2="195" y2="90" />
                  {/* Neck -> collar */}
                  <line x1="240" y1="84" x2="204" y2="124" />
                  {/* Arms -> left shoulder */}
                  <line x1="138" y1="112" x2="168" y2="140" />
                  {/* Body -> torso */}
                  <line x1="256" y1="142" x2="212" y2="158" />
                  {/* Weapon -> left hand */}
                  <line x1="76" y1="184" x2="146" y2="214" />
                  {/* Shield -> right hand */}
                  <line x1="318" y1="184" x2="244" y2="214" />
                  {/* Wrist -> left forearm */}
                  <line x1="138" y1="216" x2="156" y2="206" />
                  {/* Hands -> left palm */}
                  <line x1="76" y1="246" x2="144" y2="222" />
                  {/* Waist -> belt */}
                  <line x1="256" y1="226" x2="212" y2="210" />
                  {/* Ring 1 & Ring 2 -> hands */}
                  <line x1="138" y1="286" x2="146" y2="230" />
                  <line x1="256" y1="286" x2="244" y2="230" />
                  {/* Legs -> thigh */}
                  <line x1="158" y1="344" x2="180" y2="274" />
                  {/* Feet -> ankle */}
                  <line x1="238" y1="344" x2="214" y2="318" />
                  {/* Ranged -> back/shoulder */}
                  <line x1="76" y1="110" x2="164" y2="146" />
                  {/* Trinket -> hip */}
                  <line x1="318" y1="344" x2="220" y2="246" />
                </g>
              </svg>
              <img
                src="/images/ui/paperdoll.webp?v=99"
                alt=""
                className="paperdoll-figure"
                aria-hidden="true"
                draggable={false}
              />

              {DOLL_SLOTS.map(({ slot, label, x, y }) => {
                const itemId = character.equipment[slot];
                const item = itemId ? world.items[itemId] : undefined;
                const isMatch = compatibleSlots.includes(slot);
                const tone = item ? toneForItem(item) : undefined;
                return (
                  <button
                    key={slot}
                    type="button"
                    data-drop={`slot:${slot}`}
                    style={{ left: `${(x / 390) * 100}%`, top: `${(y / 420) * 100}%` }}
                    className={[
                      'pd-slot',
                      item ? `is-equipped item-tile--${tone}` : 'is-empty',
                      isMatch ? 'is-compat' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    title={
                      item
                        ? onHoverItem
                          ? undefined
                          : `${SLOT_LABELS[slot]}: ${titleOf(item)} (${gearText(known(item))}) — drag to Pack or double-click to unequip`
                        : `${SLOT_LABELS[slot]}: empty — drag matching gear here`
                    }
                    onPointerDown={
                      item && !fighting
                        ? (event) => {
                            onHoverItem?.(null);
                            pickUp({
                              kind: 'equipped',
                              slot,
                              itemId: item.id,
                              label: callOf(item),
                              icon: iconForItem(item),
                              tone: toneForItem(item),
                            })(event);
                          }
                        : undefined
                    }
                    onMouseEnter={item && onHoverItem ? (e) => onHoverItem({ item, x: e.clientX, y: e.clientY }) : undefined}
                    onMouseMove={item && onHoverItem ? (e) => onHoverItem({ item, x: e.clientX, y: e.clientY }) : undefined}
                    onMouseLeave={item && onHoverItem ? () => onHoverItem(null) : undefined}
                    onClick={(event) => {
                      // A mouse or finger lets go, so the frame goes back to normal when the item's card closes.
                      if (event.detail > 0) event.currentTarget.blur();
                      if (item && !wasDragged()) onInspect(item.id);
                    }}
                    onDoubleClick={() => {
                      if (item && !fighting) onCommand(`remove ${callOf(item)}`);
                    }}
                  >
                    {item ? (
                      <ItemIcon item={item} size={48} className="pd-slot__art" />
                    ) : (
                      <Icon kind={slot} size={23} className="pd-slot__empty-icon" />
                    )}
                    <span className="pd-slot__label">{label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Miniatures anchored cleanly underneath the Paper-Doll */}
          <div className="etched-frame inv-miniatures">
            <Miniatures world={world} state={state} onCommand={onCommand} />
          </div>
        </div>

        <div className="inv-right">
          {/* 4-cell Totals-Only Combat Summary Strip with instant crunchy hover breakdowns (Mockup #3) */}
          <div className="combat-summary" aria-label="Combat summary">
            <div className="sum-cell" tabIndex={0}>
              <span className="sum-k">Attack</span>
              <span className="sum-v">+{tenth(nums.toHit)}%</span>
              <div className="sum-pop" role="tooltip">
                <div className="sum-pop__head">Attack Breakdown</div>
                <div className="sum-pop__row">
                  <span>[ATTR] Precision ({precision})</span>
                  <strong>+{attrHit}%</strong>
                </div>
                {otherHit !== 0 && (
                  <div className="sum-pop__row">
                    <span>[BONUS] Gear / Royals</span>
                    <strong>{otherHit > 0 ? `+${otherHit}%` : `${otherHit}%`}</strong>
                  </div>
                )}
                <div className="sum-pop__row">
                  <span>[CRIT] Wits ({wits})</span>
                  <strong>{tenth(nums.critical)}% (×2)</strong>
                </div>
                <div className="sum-pop__total">
                  <span>TOTAL TO HIT</span>
                  <strong>+{tenth(nums.toHit)}%</strong>
                </div>
              </div>
            </div>

            <div className="sum-cell" tabIndex={0}>
              <span className="sum-k">Defence</span>
              <span className="sum-v">
                {tenth(nums.soak)}% / {tenth(nums.evasion)}%
              </span>
              <div className="sum-pop" role="tooltip">
                <div className="sum-pop__head">Defence Breakdown (Soak / Evasion)</div>
                <div className="sum-pop__row">
                  <span>[ATTR] Agility ({agility})</span>
                  <strong>+{attrEv}% ev</strong>
                </div>
                {diamondsPct > 0 && (
                  <div className="sum-pop__row">
                    <span>[CARDS] Diamonds</span>
                    <strong>+{tenth(diamondsPct)}% soak</strong>
                  </div>
                )}
                {spadesPct > 0 && (
                  <div className="sum-pop__row">
                    <span>[CARDS] Spades</span>
                    <strong>+{tenth(spadesPct)}% ev</strong>
                  </div>
                )}
                {defenceGear.map((piece) => (
                  <div key={piece.slot} className="sum-pop__row">
                    <span>
                      [{SLOT_LABELS[piece.slot].toUpperCase()}] {piece.name}
                    </span>
                    <strong>
                      {[piece.soak ? `${piece.soak}% soak` : '', piece.evasion ? `${piece.evasion}% ev` : '']
                        .filter(Boolean)
                        .join(', ')}
                    </strong>
                  </div>
                ))}
                {(otherSoak > 0 || otherEv > 0) && (
                  <div className="sum-pop__row">
                    <span>[ROYALS] {lockedRoyals.length > 0 ? lockedRoyals.join(', ') : 'Passives'}</span>
                    <strong>
                      {[otherSoak > 0 ? `+${otherSoak}% soak` : '', otherEv > 0 ? `+${otherEv}% ev` : '']
                        .filter(Boolean)
                        .join(', ')}
                    </strong>
                  </div>
                )}
                <div className="sum-pop__total">
                  <span>TOTAL</span>
                  <strong>
                    {tenth(nums.soak)}% soak · {tenth(nums.evasion)}% ev
                  </strong>
                </div>
              </div>
            </div>

            <div className="sum-cell" tabIndex={0}>
              <span className="sum-k">Damage</span>
              <span className="sum-v">{nums.hit.join('–')}</span>
              <div className="sum-pop" role="tooltip">
                <div className="sum-pop__head">Damage Breakdown</div>
                <div className="sum-pop__row">
                  <span>[WEAPON] {weaponItem ? weaponItem.shortName : 'Unarmed'}</span>
                  <strong>{nums.weapon.join('–')} base</strong>
                </div>
                <div className="sum-pop__row">
                  <span>[ATTR] Might ({might})</span>
                  <strong>+{might}%</strong>
                </div>
                {clubsPct > 0 && (
                  <div className="sum-pop__row">
                    <span>[CARDS] Clubs</span>
                    <strong>+{tenth(clubsPct)}%</strong>
                  </div>
                )}
                {otherDmg !== 0 && (
                  <div className="sum-pop__row">
                    <span>[ROYALS / ASPECTS]</span>
                    <strong>{otherDmg > 0 ? `+${otherDmg}%` : `${otherDmg}%`}</strong>
                  </div>
                )}
                <div className="sum-pop__total">
                  <span>TOTAL (avg {nums.average})</span>
                  <strong>
                    {nums.hit.join('–')} (+{tenth(nums.bonus)}%)
                  </strong>
                </div>
              </div>
            </div>

            <div className="sum-cell" tabIndex={0}>
              <span className="sum-k">Shield Ward</span>
              <span className="sum-v">{shield ? `${shield.left} / ${shield.of}` : '0 / 0'}</span>
              <div className="sum-pop sum-pop--right" role="tooltip">
                <div className="sum-pop__head">Shield Ward Breakdown</div>
                {shield ? (
                  <>
                    <div className="sum-pop__row">
                      <span>[SHIELD] {known(shield.item).name}</span>
                      <strong>{shield.of} max</strong>
                    </div>
                    <div className="sum-pop__row">
                      <span>[REMAINING] Current fight</span>
                      <strong>{shield.left} left</strong>
                    </div>
                  </>
                ) : (
                  <div className="sum-pop__row">
                    <span>[SHIELD] None equipped</span>
                    <strong>0</strong>
                  </div>
                )}
                <div className="sum-pop__total">
                  <span>TOTAL WARD</span>
                  <strong>{shield ? `${shield.left} / ${shield.of}` : '0 / 0'}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Bag Toolbar: Draggable Copper-Bronze CR Pill + Quick Gear Actions */}
          <div className="bag-toolbar">
            <div className="bag-toolbar__left">
              {coins > 0 ? (
                <button
                  type="button"
                  className="cr-pill"
                  title="Drag onto a nearby player to transfer CR, or click to inspect"
                  onPointerDown={
                    fighting
                      ? undefined
                      : pickUp({
                          kind: 'coins',
                          amount: coins,
                          label: money(coins),
                          icon: 'coins',
                          tone: 'coins',
                        })
                  }
                  onClick={() => {
                    if (!wasDragged()) onInspect(COINS);
                  }}
                >
                  <ItemIconById itemId={COINS} fallback="coins" size={16} />
                  <Coins amount={coins} />
                </button>
              ) : (
                <span className="cr-pill cr-pill--empty">
                  <Coins amount={0} />
                </span>
              )}
              {banked > 0 && (
                <span className="faint inv-pane__bank">
                  Bank: <Coins amount={banked} />
                </span>
              )}
            </div>
            <div className="bag-toolbar__actions">
              <button type="button" className="sci-btn" disabled={fighting} onClick={() => onCommand('wear all')}>
                Wear All
              </button>
              <button type="button" className="sci-btn" disabled={fighting} onClick={() => onCommand('remove all')}>
                Unequip All
              </button>
            </div>
          </div>

          <section className="etched-frame pack-panel" data-drop="pack" data-loot-to="" aria-label="Unequipped pack">
            <h3 className="etched-head">Pack ({packEntries.length})</h3>
            {packEntries.length === 0 ? (
              <p className="muted pack-panel__empty">Pack is empty. Drag worn items here to unequip.</p>
            ) : (
              <div className="pack-grid">
                {packEntries.map(({ item, qty, bound, upgrade }) => {
                  const tone = toneForItem(item);
                  const trouble = item.slot ? wearTrouble(character, item) : undefined;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`item-tile item-tile--${tone}${trouble ? ' is-locked' : ''}`}
                      title={
                        onHoverItem
                          ? undefined
                          : [
                              titleOf(item),
                              item.slot ? gearText(known(item)) : (goodsText(item) ?? 'misc'),
                              sellPrice(item) > 0 ? `Worth ${money(sellPrice(item))}` : '',
                              trouble ? `Cannot wear: ${trouble}` : 'Click to inspect · Right-click or double-click to equip · Drag to slot or player',
                            ]
                              .filter(Boolean)
                              .join('\n')
                      }
                      onPointerDown={
                        fighting
                          ? undefined
                          : (event) => {
                              onHoverItem?.(null);
                              pickUp({
                                kind: 'pack',
                                itemId: item.id,
                                qty,
                                label: callOf(item),
                                icon: iconForItem(item),
                                tone,
                                slot: placesFor(item)[0],
                              })(event);
                            }
                      }
                      onMouseEnter={onHoverItem ? (e) => onHoverItem({ item, x: e.clientX, y: e.clientY }) : undefined}
                      onMouseMove={onHoverItem ? (e) => onHoverItem({ item, x: e.clientX, y: e.clientY }) : undefined}
                      onMouseLeave={onHoverItem ? () => onHoverItem(null) : undefined}
                      onClick={() => {
                        if (!wasDragged()) onInspect(item.id);
                      }}
                      onContextMenu={(event) => {
                        if (fighting) return;
                        if (item.slot && !trouble) {
                          event.preventDefault();
                          onCommand(`wear ${callOf(item)}`);
                        }
                      }}
                      onDoubleClick={() => {
                        if (fighting) return;
                        if (item.slot && !trouble) onCommand(`wear ${callOf(item)}`);
                        else if (item.draught) onCommand(`drink ${callOf(item)}`);
                        else if (item.food) onCommand(`eat ${callOf(item)}`);
                      }}
                    >
                      {upgrade && (
                        <span className="item-tile__up" title="Stat upgrade over current gear" aria-label="Upgrade">
                          ▲
                        </span>
                      )}
                      {qty > 1 && <span className="item-tile__qty">×{qty}</span>}
                      {bound && <span className="item-tile__bound" title="Outcaste-bound">B</span>}
                      <ItemIcon item={item} size={52} className="item-tile__icon" />
                      <span className={`item-tile__label ${rarityClass(item)}`}>{labels.get(item.id) ?? known(item).shortName}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Unused Cards Strip so spare Pip/Royal cards are visible directly in Inventory */}
          {(state.heldCards?.length ?? 0) > 0 && (
            <section className="etched-frame inv-cards" aria-label="Unused cards">
              <h3 className="etched-head">Unused Cards ({state.heldCards?.length ?? 0})</h3>
              <div className="inv-cards__strip">
                {(state.heldCards ?? []).map((card, idx) => {
                  const art = pipCardSrc(card);
                  return (
                    <button
                      key={`${card}-${idx}`}
                      type="button"
                      className="inv-cards__chip"
                      disabled={fighting}
                      title={`Click to use ${card} (or manage on the Cards tab)`}
                      onClick={() => onCommand(`use ${card.toLowerCase()}`)}
                    >
                      {art && <img className="inv-cards__art" src={art} alt="" loading="lazy" />}
                      <span>{card}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
