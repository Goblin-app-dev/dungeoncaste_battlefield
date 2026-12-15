import { knownName } from '../engine/lore';
import { GENERATED_NAME, RARITIES, nameRarity, ownId, tierName, rarityClass } from '../engine/gearGen';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { skillIconSrc } from '../data/skillIcons';
import { world } from '../data/world';
import { describeCard } from '../engine/cards';
import type { ItemDefinition, LogEntry } from '../models/types';
import { ItemIcon } from './Icons';
import { usePinnedScroll } from './usePinnedScroll';

/** Parses a shop `list` log entry into structured 1-line-per-item rows with painted art. */
const SHOP_LIST_RE = /^(.+?) has: (.+?)\.(?:\s+(You have .+))?$/;
const SHOP_ITEM_RE = /^(.+?)\s*\((.+)\),\s*(\d+\s*CR)$/i;

interface ParsedShopList {
  keeper: string;
  purse?: string;
  items: { name: string; stats: string; price: string; item?: ItemDefinition }[];
}

function parseShopList(text: string): ParsedShopList | null {
  const m = SHOP_LIST_RE.exec(text.trim());
  if (!m) return null;
  const [, keeper, body, purse] = m;
  if (!keeper || !body) return null;
  const parts = body.split('; ');
  const items: ParsedShopList['items'] = [];
  for (const part of parts) {
    const im = SHOP_ITEM_RE.exec(part.trim());
    if (!im) return null;
    const [, name, stats, price] = im;
    if (!name || !stats || !price) return null;
    items.push({ name, stats, price, item: ITEM_BY_LOWER.get(name.toLowerCase()) });
  }
  return items.length > 0 ? { keeper, purse, items } : null;
}

export type ScrollFilter = 'all' | 'battle' | 'chat' | 'guide';

export interface InlineKeyword {
  word: string;
  command: string;
  title: string;
}

interface NarrativeLogProps {
  entries: LogEntry[];
  /** Room-contextual clickable words (exits, objects, NPCs). */
  keywords?: InlineKeyword[];
  onCommand?: (command: string) => void;
  onInspectItem?: (item: ItemDefinition) => void;
  onOpenCards?: () => void;
}

/** The numbers in a battle line stand out, as they are what a fight is read for. */
function withNumbers(text: string) {
  return text.split(/(\d+)/).map((part, index) => (index % 2 ? <b key={index}>{part}</b> : part));
}

const SKILL_PREFIX_RE = /^([A-Z][A-Za-z ]+?)!\s+(.*)$/;
const BUFF_TRAILER_RE = /^(.*?)\s+\[([^\]]+)\]$/;
const HEAL_LINE_RE = /\b(?:heals you for|You recover \d+|gives you \d+ health|give .+ \d+ health)\b/i;

/** Renders a combat log line with prominent skill badges, healing callouts, and buff chips. */
function renderCombatLine(entry: LogEntry) {
  let body = entry.text;
  let skillName: string | undefined;
  let skillIcon: string | undefined;
  const sm = SKILL_PREFIX_RE.exec(body);
  if (sm && sm[1] && sm[2]) {
    const icon = skillIconSrc(sm[1]);
    if (icon) {
      skillName = sm[1];
      skillIcon = icon;
      body = sm[2];
    }
  }
  let chips: string[] = [];
  const bm = BUFF_TRAILER_RE.exec(body);
  if (bm && bm[1] && bm[2]) {
    body = bm[1];
    chips = bm[2].split(/\s*·\s*/).filter(Boolean);
  }
  const isHeal = entry.tone === 'aid' && HEAL_LINE_RE.test(entry.text);
  return {
    isHeal,
    hasSkill: Boolean(skillName),
    content: (
      <>
        {skillName && (
          <span className="combat-log__skill-badge">
            {skillIcon && <img src={skillIcon} alt="" className="combat-log__skill-icon" />}
            <span>{skillName}</span>
          </span>
        )}
        {isHeal && <span className="combat-log__heal-badge">♥ +HP</span>}
        <span className="combat-log__body">{entry.tone === 'kill' ? withDrops(body) : withNumbers(body)}</span>
        {chips.length > 0 && (
          <span className="combat-log__chips">
            {chips.map((chip, i) => (
              <span
                key={i}
                className={`combat-log__chip${/^Heal/i.test(chip) ? ' combat-log__chip--heal' : ''}`}
              >
                {chip}
              </span>
            ))}
          </span>
        )}
      </>
    ),
  };
}

/** A sentence that counts something: the system's, even in the middle of the story. */
const COUNTS = /→|%|\b(?:CR|XP|HP)\b|\d[\d.–]* (?:more |of \d+ )?(?:experience|damage|health|spirit)|\bfor \d+\b|\b\d+ of \d+\b/;

/** Card names mentioned in log lines (e.g. "7 of spades", "jack of hearts"). */
const CARD_RE = /\b(?:(?:[2-9]|10|jack|queen|king) of (?:spades|hearts|diamonds|clubs))\b/gi;

/** Non-miniature, non-coin items indexed by lowercase full name (longest first so multi-word items match whole). */
const ITEM_NAMES = Object.values(world.items)
  .filter((item) => !item.miniature && item.id !== 'coins' && item.name.length >= 4)
  .sort((a, b) => b.name.length - a.name.length);
/** Gear that monsters leave. Under its bare name it is the plain piece, whatever it was written with. */
const DROPPED = new Set(
  Object.values(world.mobs).flatMap((mob) => mob.loot ?? []).filter((id) => world.items[id]?.slot),
);
const ITEM_BY_LOWER = new Map(
  ITEM_NAMES.map((item) => [item.name.toLowerCase(), DROPPED.has(item.id) ? world.items[ownId(item, 'common', 0)]! : item]),
);
const LOG_NAMES = [
  ...ITEM_NAMES.filter((item) => DROPPED.has(item.id)).flatMap((item) => RARITIES.slice(1).map((tier) => tierName(item.name, tier))),
  ...ITEM_NAMES.map((item) => item.name),
];
const ITEM_RE = new RegExp(
  `\\b(${[...LOG_NAMES.map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), GENERATED_NAME].join('|')})\\b`,
  'gi',
);

/** A kill names what it dropped, each piece in the colour of its tier. */
const withDrops = (text: string): React.ReactNode =>
  text.split(ITEM_RE).map((piece, index) => {
    const rarity = ITEM_BY_LOWER.has(piece.toLowerCase()) ? 'common' : nameRarity(piece);
    return index % 2 === 1 && rarity !== 'common' ? (
      <span key={index} className={`rarity-${rarity}`}>
        {knownName(piece)}
      </span>
    ) : (
      <Fragment key={index}>{withNumbers(piece)}</Fragment>
    );
  });

/** Every line that says a monster is in the room, so that it can stand out wherever it is told. */
const FOES = new RegExp(
  `(${Object.values(world.mobs)
    .flatMap((mob) => [mob.roomText, `${mob.name} is here, drawn by the noise.`])
    .map((line) => line.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|')})`,
);

export function NarrativeLog({
  entries,
  keywords = [],
  onCommand,
  onInspectItem,
  onOpenCards,
}: NarrativeLogProps) {
  const [filter, setFilter] = useState<ScrollFilter>('all');
  const [away, setAway] = useState(false);
  const [unread, setUnread] = useState(0);
  const lastSeenId = useRef<string | undefined>(entries.at(-1)?.id);

  const filtered = useMemo(() => {
    if (filter === 'battle') return entries.filter((entry) => entry.combat);
    if (filter === 'chat') return entries.filter((entry) => !entry.guide && (entry.kind === 'chat' || entry.kind === 'system'));
    if (filter === 'guide') return entries.filter((entry) => entry.guide);
    return entries;
  }, [entries, filter]);

  const newestId = filtered.at(-1)?.id;
  const scroller = usePinnedScroll(newestId);

  // Track whether the user has scrolled up and count unread lines arriving while scrolled up.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onScroll = () => {
      const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight <= 36;
      setAway(!atBottom);
      if (atBottom) setUnread(0);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [scroller]);

  useEffect(() => {
    if (newestId && newestId !== lastSeenId.current) {
      lastSeenId.current = newestId;
      if (away) setUnread((n) => n + 1);
    }
  }, [newestId, away]);

  const jumpToLatest = () => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
    setAway(false);
    setUnread(0);
  };

  // Pre-build clickable room keyword regex (exits, objects, NPCs).
  const keywordMatcher = useMemo(() => {
    const clean = keywords
      .filter((kw) => kw.word.length >= 3)
      .sort((a, b) => b.word.length - a.word.length);
    if (clean.length === 0) return null;
    const byLower = new Map(clean.map((kw) => [kw.word.toLowerCase(), kw]));
    const re = new RegExp(
      `\\b(${clean.map((kw) => kw.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`,
      'gi',
    );
    return { byLower, re };
  }, [keywords]);

  /** Turn known cards, items, and room keywords into interactive inline links. */
  const linkifyText = (text: string, allowRoomKeywords: boolean): React.ReactNode => {
    const parts = text.split(CARD_RE);
    const cardMatches = text.match(CARD_RE) ?? [];
    const out: React.ReactNode[] = [];
    parts.forEach((segment, idx) => {
      if (segment) {
        // Highlight known item names inside the segment.
        const itemParts = segment.split(ITEM_RE);
        itemParts.forEach((piece, iIdx) => {
          if (!piece) return;
          const foundItem = ITEM_BY_LOWER.get(piece.toLowerCase());
          const rarity = foundItem ? 'common' : nameRarity(piece);
          if (rarity !== 'common') {
            out.push(
              <span key={`r-${idx}-${iIdx}`} className={`rarity-${rarity}`}>
                {piece === piece.toLowerCase() ? knownName(piece).toLowerCase() : knownName(piece)}
              </span>,
            );
            return;
          }
          if (foundItem && onInspectItem) {
            out.push(
              <button
                key={`i-${idx}-${iIdx}`}
                type="button"
                className={`log-link log-link--item ${rarityClass(foundItem)}`}
                title={`Inspect ${foundItem.name}`}
                onClick={() => onInspectItem(foundItem)}
              >
                {piece}
              </button>,
            );
            return;
          }
          if (allowRoomKeywords && keywordMatcher && onCommand) {
            const kwParts = piece.split(keywordMatcher.re);
            kwParts.forEach((kPiece, kIdx) => {
              if (!kPiece) return;
              const kw = keywordMatcher.byLower.get(kPiece.toLowerCase());
              if (kw) {
                out.push(
                  <button
                    key={`k-${idx}-${iIdx}-${kIdx}`}
                    type="button"
                    className="log-link log-link--kw"
                    title={kw.title}
                    onClick={() => onCommand(kw.command)}
                  >
                    {kPiece}
                  </button>,
                );
              } else {
                out.push(<Fragment key={`t-${idx}-${iIdx}-${kIdx}`}>{kPiece}</Fragment>);
              }
            });
          } else {
            out.push(<Fragment key={`s-${idx}-${iIdx}`}>{piece}</Fragment>);
          }
        });
      }
      const cardMatch = cardMatches[idx];
      if (cardMatch) {
        const lower = cardMatch.toLowerCase();
        out.push(
          <button
            key={`c-${idx}`}
            type="button"
            className="log-link log-link--card"
            title={`${cardMatch}: ${describeCard(lower)} — click to open Cards`}
            onClick={() => onOpenCards?.()}
          >
            [{cardMatch}]
          </button>,
        );
      }
    });
    return out;
  };

  const voices = (text: string, allowRoomKeywords: boolean) =>
    text.split(/(?<=[.!?]["”]?)(\s+)/).map((part, index) =>
      COUNTS.test(part) ? (
        <span key={index} className="machine">
          {linkifyText(part, false)}
        </span>
      ) : (
        <Fragment key={index}>{linkifyText(part, allowRoomKeywords)}</Fragment>
      ),
    );

  const told = (text: string, allowRoomKeywords: boolean) =>
    text.split(FOES).map((part, index) =>
      index % 2 ? (
        <strong key={index} className="foe">
          {part}
        </strong>
      ) : (
        <Fragment key={index}>{voices(part, allowRoomKeywords)}</Fragment>
      ),
    );

  return (
    <div className="narrative-shell">
      <div className="narrative-filter" role="tablist" aria-label="Scroll filter">
        {(
          [
            ['all', 'All'],
            ['battle', 'Battle'],
            ['chat', 'Chat'],
            ['guide', 'Guide'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={filter === id}
            className={`narrative-filter__btn${filter === id ? ' is-active' : ''}`}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="narrative" ref={scroller} role="log" aria-live="polite" aria-label="Story and battle log">
        {filtered.length === 0 && (
          <p className="narrative__empty">
            {filter === 'all' ? (
              <>
                Type <code>look</code> to begin, or <code>help</code> for commands.
              </>
            ) : (
              `No ${filter} entries yet.`
            )}
          </p>
        )}

        {filtered.map((entry, idx) => {
          const isRecent = idx >= filtered.length - 4;
          if (entry.kind === 'player') {
            return (
              <p key={entry.id} className="narrative__command">
                <span aria-hidden="true">›</span> {entry.text}
              </p>
            );
          }
          if (entry.kind === 'location') {
            return (
              <h2 key={entry.id} className="narrative__heading">
                {entry.text}
              </h2>
            );
          }
          if (entry.combat && entry.kind !== 'chat') {
            const { isHeal, hasSkill, content } = renderCombatLine(entry);
            return (
              <p
                key={entry.id}
                className={`narrative__combat combat-log__line combat-log__line--${entry.tone ? `tone-${entry.tone}` : entry.kind}${hasSkill ? ' combat-log__line--has-skill' : ''}${isHeal ? ' combat-log__line--heal' : ''}`}
              >
                {content}
              </p>
            );
          }
          if (entry.kind === 'system') {
            const shop = parseShopList(entry.text);
            if (shop) {
              return (
                <div key={entry.id} className="shop-log" aria-label={`${shop.keeper} wares`}>
                  <div className="shop-log__head">
                    <strong>{shop.keeper}</strong>
                    {shop.purse && <span className="shop-log__purse">{shop.purse}</span>}
                  </div>
                  <ul className="shop-log__list">
                    {shop.items.map((row) => (
                      <li key={row.name} className="shop-log__row">
                        <div className="shop-log__main">
                          {row.item && <ItemIcon item={row.item} size={30} className="shop-log__icon" />}
                          <div className="shop-log__text">
                            {row.item && onInspectItem ? (
                              <button
                                type="button"
                                className="shop-log__name"
                                title={`Inspect ${row.name}`}
                                onClick={() => onInspectItem(row.item!)}
                              >
                                {row.name}
                              </button>
                            ) : (
                              <span className="shop-log__name">{row.name}</span>
                            )}
                            <span className="shop-log__stats">{row.stats}</span>
                          </div>
                        </div>
                        <div className="shop-log__right">
                          <span className="shop-log__price">{row.price}</span>
                          {onCommand && (
                            <button
                              type="button"
                              className="shop-log__buy"
                              onClick={() => onCommand(`buy ${row.name.toLowerCase()}`)}
                            >
                              Buy
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            }
          }
          return (
            <p key={entry.id} className={`narrative__line narrative__line--${entry.kind}`}>
              {entry.kind === 'chat'
                ? linkifyText(entry.text, false)
                : told(entry.text, entry.kind === 'narrative' && isRecent)}
            </p>
          );
        })}
      </div>

      {away && (
        <button type="button" className="narrative__jump" onClick={jumpToLatest}>
          ↓ Jump to latest{unread > 0 ? ` (${unread})` : ''}
        </button>
      )}
    </div>
  );
}
