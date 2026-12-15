import { useEffect, useMemo, useRef, useState } from 'react';
import { SUITS, SUIT_LABELS, SUIT_MARKS, suitOf } from '../models/cards';
import { ROYAL_KITS, type CardRole } from '../data/skills';
import { ASPECT_LEVEL } from '../engine/royalFight';
import { ROLE_LABELS, arcanaOf, lockedCards, royalMatches, royalOf, sameRank, unlocksEarned, unlocksLeft } from '../models/royals';
import type { GameState, SuitId } from '../models/types';
import { skillIconSrc } from '../data/skillIcons';
import { cardFace } from './CardPopup';
import { Dialog } from './Dialog';
import { Terms } from './Terms';
import { useCardDrag } from './useCardDrag';

interface DeckTableBodyProps {
  state: GameState;
  fighting: boolean;
  onCommand: (command: string) => void;
  /** Optional close handler when shown as a standalone dialog. */
  onClose?: () => void;
}

interface DeckTableProps extends DeckTableBodyProps {
  onClose: () => void;
}

const SLOT_RANKS = ['jack', 'queen', 'king'] as const;
type SlotRank = (typeof SLOT_RANKS)[number];
type RankFilter = 'all' | SlotRank;
type SuitFilter = 'all' | SuitId;
type RoleFilter = 'all' | CardRole;
const ROLES = Object.keys(ROLE_LABELS) as CardRole[];

const RANK_LABELS: Record<SlotRank, string> = {
  jack: 'Jack',
  queen: 'Queen',
  king: 'King',
};

const RANK_ART: Record<SlotRank, string> = {
  jack: '/images/card-jack.jpg',
  queen: '/images/card-queen.jpg',
  king: '/images/card-king.jpg',
};

function rankOfCard(id: string): SlotRank {
  return id.split(' ')[0] as SlotRank;
}

/**
 * The Deck Table body: Solitaire-inspired layout with 3 Royal slots + 4th Awakened Ace slot across the top,
 * abilities directly below each slotted card, and available royal cards across the bottom. Cards move by
 * dragging. By keyboard, the up and down arrows move the card that has the focus.
 */
export function DeckTableBody({ state, fighting, onCommand, onClose }: DeckTableBodyProps) {
  const [suitFilter, setSuitFilter] = useState<SuitFilter>('all');
  const [rankFilter, setRankFilter] = useState<RankFilter>('all');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  /** The card whose lock is about to change, until that is confirmed. */
  const [asking, setAsking] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  const slots = state.character.slots ?? [];
  const locked = lockedCards(state.character);
  const unlocks = unlocksLeft(state.character);
  const arcana = arcanaOf(slots);

  const heldRoyals = useMemo(
    () => (state.heldCards ?? []).filter((id) => Boolean(royalOf(id))),
    [state.heldCards],
  );

  const filteredRoyals = useMemo(
    () =>
      heldRoyals.filter(
        (id) =>
          (suitFilter === 'all' || suitOf(id) === suitFilter) &&
          (rankFilter === 'all' || rankOfCard(id) === rankFilter) &&
          (roleFilter === 'all' || royalOf(id)!.role === roleFilter) &&
          royalMatches(royalOf(id)!, query),
      ),
    [heldRoyals, suitFilter, rankFilter, roleFilter, query],
  );

  const activeId = selectedId && heldRoyals.includes(selectedId) ? selectedId : null;
  const previewCard = activeId ? royalOf(activeId) : undefined;
  const preview = useRef<HTMLDivElement>(null);
  // It opens above the cards, which on a phone can be out of sight.
  useEffect(() => {
    if (activeId) preview.current?.scrollIntoView({ block: 'nearest' });
  }, [activeId]);
  const replaces = activeId ? sameRank(slots, activeId) : undefined;
  const hypotheticalSlots = activeId
    ? replaces
      ? slots.map((id) => (id === replaces ? activeId : id))
      : [...slots, activeId]
    : [];
  const wouldAwaken = activeId ? arcanaOf(hypotheticalSlots) : undefined;

  const cardIn = (rank: SlotRank) => royalOf(slots.find((id) => rankOfCard(id) === rank) ?? '');

  /** Anywhere along the top will do: each card has only one place it can go. */
  const drop = (id: string, place: string) => {
    if (fighting) return;
    if (slots.includes(id)) {
      if (place === 'deck') onCommand(`unslot ${id}`);
      return;
    }
    if (place !== 'slots') return;
    const taken = sameRank(slots, id);
    if (taken && locked.includes(taken)) {
      setNotice(`The ${taken} is locked in that place. Unlock it first.`);
      return;
    }
    if (taken) onCommand(`unslot ${taken}`);
    onCommand(`slot ${id}`);
    setSelectedId(null);
    setAsking(null);
    setNotice('');
  };
  const { drag, pickUp, wasDragged } = useCardDrag(drop);

  const missingRanks = SLOT_RANKS.filter((r) => !slots.some((id) => rankOfCard(id) === r));

  return (
    <div className="deck-table__inline">
      <header className="deck-table__header">
        <div>
          <h2 id="deck-table-title">Card Deck</h2>
          <p className="muted">
            Drag a Jack, Queen, and King into the top slots, then lock them to activate their skills. Drag an
            unlocked card back down to remove it.
          </p>
          <p className="deck-table__unlocks">
            Unlocks available: <strong>{unlocks}</strong> of {unlocksEarned(state.character.level)}
            <span className="faint"> You gain one every 10 levels. Locking is free.</span>
          </p>
        </div>
        {onClose && (
          <button type="button" onClick={onClose}>
            Close
          </button>
        )}
      </header>

      {fighting && (
        <p className="deck-table__fight-note" role="status">
          You are in a fight. You can read your cards, but moving and locking them wait until the fight is
          over.
        </p>
      )}

      <p className="deck-table__not-yet" role="status">
        {notice}
      </p>

      {/* Top Solitaire Row: 3 Royal Slots + 4th Ace Slot. It stays in sight while the rest scrolls. */}
      <section
        className="deck-table__top"
        data-drop="slots"
        aria-label="Slotted royal cards and awakened Ace"
      >
        <div className="deck-table__top-grid">
          {SLOT_RANKS.map((rank) => {
            const card = cardIn(rank);
            const isLocked = Boolean(card && locked.includes(card.id));
            const loose = card && !isLocked && !fighting;
            const wanted =
              drag && royalOf(drag.card) && rankOfCard(drag.card) === rank && !slots.includes(drag.card);
            return (
              <div
                key={rank}
                className={[
                  'deck-table__card-slot',
                  card ? 'is-filled' : 'is-empty',
                  card && !isLocked ? 'is-loose' : '',
                  wanted && !isLocked ? 'is-wanted' : '',
                  loose ? 'is-draggable' : '',
                  drag?.card === card?.id && drag ? 'is-held' : '',
                ].join(' ')}
                {...(card
                  ? {
                      tabIndex: 0,
                      role: 'group',
                      'aria-label': `${card.title}, ${isLocked ? 'locked' : 'preview only. Down arrow takes it out'}`,
                    }
                  : {})}
                onPointerDown={loose ? pickUp(card.id) : undefined}
                onContextMenu={(event) => event.preventDefault()}
                onKeyDown={(event) => {
                  if (!loose || event.key !== 'ArrowDown') return;
                  event.preventDefault();
                  drop(card.id, 'deck');
                }}
              >
                {card ? (
                  <>
                    <img src={RANK_ART[rank]} alt="" draggable={false} className="deck-table__card-art" />
                    <span className="deck-table__pip">{cardFace(card.id)}</span>
                    <span className="deck-table__state">{isLocked ? 'Locked' : 'Preview'}</span>
                    <span className="deck-table__slot-banner">{card.title}</span>
                    {ROYAL_KITS[card.id] && (
                      <div
                        className="deck-table__card-aspects"
                        role="group"
                        aria-label={`${card.title} aspects`}
                        onPointerDown={(event) => event.stopPropagation()}
                      >
                        {ROYAL_KITS[card.id]!.aspects.map((aspect, index) => {
                          const chosen = state.character.aspects?.[card.id] === index;
                          return (
                            <button
                              key={aspect.name}
                              type="button"
                              className={`card-aspect-pill${chosen ? ' is-active' : ''}`}
                              aria-pressed={chosen}
                              disabled={fighting || state.character.level < ASPECT_LEVEL}
                              title={
                                state.character.level < ASPECT_LEVEL
                                  ? `Unlocks at level ${ASPECT_LEVEL}: ${aspect.does.join(' ')}`
                                  : `${aspect.name}: ${aspect.does.join(' ')}`
                              }
                              onClick={(event) => {
                                event.stopPropagation();
                                onCommand(aspect.name);
                              }}
                            >
                              {aspect.name.replace(/^Aspect of (?:the )?/i, '')}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <img
                      src="/images/card-back.jpg"
                      alt=""
                      draggable={false}
                      className="deck-table__card-art is-dim"
                    />
                    <span className="deck-table__empty-badge">
                      <strong>{RANK_LABELS[rank]}</strong>
                      <span>Empty</span>
                    </span>
                  </>
                )}
              </div>
            );
          })}

          {/* 4th Sovereign Slot (Awakened Arcana) */}
          <div
            className={`deck-table__card-slot deck-table__card-slot--ace ${
              arcana ? 'is-filled' : wouldAwaken ? 'is-previewing' : 'is-empty'
            }`}
          >
            {arcana ? (
              <>
                <img src="/images/card-ace.jpg" alt="" className="deck-table__card-art" />
                <span className="deck-table__pip">✦</span>
                <span className="deck-table__slot-banner">{arcana.title}</span>
              </>
            ) : (
              <>
                <img src="/images/card-back.jpg" alt="" className="deck-table__card-art is-dim" />
                <span className="deck-table__empty-badge">
                  <strong>Sovereign</strong>
                  <span>{wouldAwaken ? `Preview: ${wouldAwaken.title}` : 'Ability'}</span>
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="deck-table__details" data-drop="deck" aria-label="What the slotted cards do">
        {SLOT_RANKS.map((rank) => {
          const card = cardIn(rank);
          const isLocked = Boolean(card && locked.includes(card.id));
          return (
            <div key={rank} className="deck-table__slot-abilities">
              {card ? (
                <>
                  <h3>{card.title}</h3>
                  <p className="faint">{ROLE_LABELS[card.role]}</p>
                  <p className={isLocked ? 'deck-table__works' : 'deck-table__not-yet'}>
                    {isLocked ? 'Locked, and working.' : 'Preview only. It does nothing until you lock it.'}
                  </p>
                  {ROYAL_KITS[card.id] && (() => {
                    const chosenIdx = state.character.aspects?.[card.id];
                    const activeAspect = chosenIdx !== undefined ? ROYAL_KITS[card.id]!.aspects[chosenIdx] : undefined;
                    if (!activeAspect) return null;
                    return (
                      <div className="deck-table__active-aspect">
                        <strong>{activeAspect.name}</strong>
                        <p className="faint">
                          <Terms text={activeAspect.does.join(' ')} />
                        </p>
                      </div>
                    );
                  })()}
                  {asking === card.id ? (
                    <div className="deck__actions">
                      <button
                        type="button"
                        autoFocus
                        onClick={() => {
                          onCommand(`${isLocked ? 'unlock' : 'lock'} ${card.id}`);
                          setAsking(null);
                        }}
                      >
                        {isLocked ? 'Yes, use 1 unlock' : 'Yes, lock it'}
                      </button>
                      <button type="button" onClick={() => setAsking(null)}>
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={fighting || (isLocked && unlocks === 0)}
                      title={isLocked && unlocks === 0 ? 'You have no unlocks left.' : undefined}
                      onClick={() => setAsking(card.id)}
                    >
                      {isLocked ? 'Unlock' : 'Lock in place'}
                    </button>
                  )}
                  <ul className="deck-table__ability-list">
                    {card.skills
                      .filter((skill) => !skill.later)
                      .map((skill) => {
                        const iconSrc = skillIconSrc(skill.name);
                        return (
                          <li key={skill.name}>
                            <span className="deck-table__skill-head">
                              {iconSrc && <img className="deck-table__skill-icon" src={iconSrc} alt="" draggable={false} />}
                              <strong>{skill.name}</strong> <span className="faint">(Lv {skill.level})</span>
                            </span>
                            <p>
                              <Terms text={skill.text} />
                            </p>
                          </li>
                        );
                      })}
                  </ul>
                </>
              ) : (
                <p className="faint">Drag a {RANK_LABELS[rank]} to its place.</p>
              )}
            </div>
          );
        })}
        <div className="deck-table__slot-abilities">
          {arcana ? (
            <div className="deck-table__arcana-details">
              <p>
                <strong>Aura</strong> <span className="faint">(Unlocks at Lv 25)</span>:{' '}
                <Terms text={arcana.aura} />
              </p>
              <p>
                <strong>Catalyst</strong> <span className="faint">(Unlocks at Lv 25)</span>:{' '}
                <Terms text={arcana.catalyst} />
              </p>
              <p>
                <strong>{arcana.finisher.name}</strong>{' '}
                <span className="faint">(Unlocks at Lv 40)</span>:{' '}
                <Terms text={arcana.finisher.text} />
              </p>
            </div>
          ) : wouldAwaken ? (
            <p className="muted">
              Slotting <strong>{previewCard?.title}</strong> awakens <strong>{wouldAwaken.title}</strong>.
            </p>
          ) : (
            <p className="faint">Needs {missingRanks.map((r) => RANK_LABELS[r]).join(', ')} to awaken.</p>
          )}
        </div>
      </section>

      {/* Bottom Section: Possible Royal Cards */}
      <section className="deck-table__bottom" data-drop="deck" aria-label="Available royal cards">
        <div className="deck-table__bottom-head">
          <h3>Available Royal Cards ({heldRoyals.length})</h3>
          <div className="deck-table__filters">
            <label className="deck-table__search">
              Search your cards
              <input
                type="search"
                value={query}
                placeholder="support, or burn"
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <div className="deck-table__filter-group" role="group" aria-label="Filter by type">
              {(['all', ...ROLES] as const).map((role) => (
                <button
                  key={role}
                  type="button"
                  aria-pressed={roleFilter === role}
                  className={roleFilter === role ? 'is-active' : ''}
                  onClick={() => setRoleFilter(role)}
                >
                  {role === 'all' ? 'All types' : ROLE_LABELS[role]}
                </button>
              ))}
            </div>
            <div className="deck-table__filter-group" role="group" aria-label="Filter by suit">
              <button
                type="button"
                aria-pressed={suitFilter === 'all'}
                className={suitFilter === 'all' ? 'is-active' : ''}
                onClick={() => setSuitFilter('all')}
              >
                All suits
              </button>
              {SUITS.map((suit) => (
                <button
                  key={suit}
                  type="button"
                  aria-pressed={suitFilter === suit}
                  className={suitFilter === suit ? 'is-active' : ''}
                  onClick={() => setSuitFilter(suit)}
                >
                  {SUIT_MARKS[suit]} {SUIT_LABELS[suit]}
                </button>
              ))}
            </div>
            <div className="deck-table__filter-group" role="group" aria-label="Filter by rank">
              <button
                type="button"
                aria-pressed={rankFilter === 'all'}
                className={rankFilter === 'all' ? 'is-active' : ''}
                onClick={() => setRankFilter('all')}
              >
                All ranks
              </button>
              {SLOT_RANKS.map((rank) => (
                <button
                  key={rank}
                  type="button"
                  aria-pressed={rankFilter === rank}
                  className={rankFilter === rank ? 'is-active' : ''}
                  onClick={() => setRankFilter(rank)}
                >
                  {RANK_LABELS[rank]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {previewCard && (
          <div ref={preview} className="deck-table__preview" role="region" aria-label="Selected card preview">
            <div className="deck-table__preview-head">
              <div>
                <strong>
                  {cardFace(previewCard.id)} {previewCard.title}, {ROLE_LABELS[previewCard.role].toLowerCase()}
                </strong>
                {replaces && <span className="deck-table__replaces">Would replace {replaces}</span>}
              </div>
              <div className="deck-table__preview-actions">
                <button type="button" onClick={() => setSelectedId(null)}>
                  Close
                </button>
              </div>
            </div>
            <p className="muted">
              {wouldAwaken
                ? `Awakens Ace: ${wouldAwaken.title}`
                : 'Does not awaken an Arcana yet (needs Jack, Queen, and King).'}
            </p>
            <ul className="deck-table__skills">
              {previewCard.skills
                .filter((s) => !s.later)
                .map((skill) => (
                  <li key={skill.name}>
                    <strong>{skill.name}</strong> (Lv {skill.level}): <Terms text={skill.text} />
                  </li>
                ))}
            </ul>
          </div>
        )}

        {filteredRoyals.length === 0 ? (
          <p className="muted deck-table__empty-msg">
            {heldRoyals.length === 0
              ? 'No royal cards waiting in your deck.'
              : 'None of your royal cards match.'}
          </p>
        ) : (
          <ul className="deck-table__card-row">
            {filteredRoyals.map((id) => {
              const card = royalOf(id)!;
              const rank = rankOfCard(id);
              const isSelected = activeId === id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-keyshortcuts="ArrowUp"
                    className={[
                      'deck-table__card-tile',
                      isSelected ? 'is-active' : '',
                      fighting ? '' : 'is-draggable',
                      drag?.card === id ? 'is-held' : '',
                    ].join(' ')}
                    onPointerDown={fighting ? undefined : pickUp(id)}
                    onContextMenu={(event) => event.preventDefault()}
                    onClick={() => {
                      if (!wasDragged()) setSelectedId(isSelected ? null : id);
                    }}
                    onKeyDown={(event) => {
                      if (event.key !== 'ArrowUp') return;
                      event.preventDefault();
                      drop(id, 'slots');
                    }}
                  >
                    <img src={RANK_ART[rank]} alt="" draggable={false} className="deck-table__tile-art" />
                    <span className="deck-table__pip">{cardFace(id)}</span>
                    <span className="deck-table__tile-title">
                      {card.title}
                      <small>{ROLE_LABELS[card.role]}</small>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {drag && (
        <div className="deck-table__drag" style={{ left: drag.x, top: drag.y }} aria-hidden="true">
          <img src={RANK_ART[rankOfCard(drag.card)]} alt="" />
          <span className="deck-table__pip">{cardFace(drag.card)}</span>
        </div>
      )}
    </div>
  );
}

export function DeckTable({ state, fighting, onCommand, onClose }: DeckTableProps) {
  return (
    <Dialog className="deck-table" labelledBy="deck-table-title" onClose={onClose}>
      <DeckTableBody state={state} fighting={fighting} onCommand={onCommand} onClose={onClose} />
    </Dialog>
  );
}
