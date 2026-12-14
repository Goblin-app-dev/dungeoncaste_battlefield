/**
 * What can be done about someone, for the right-click menu. Every entry is a command the game
 * understands, or opens the card where the rest is chosen, and nothing is listed that would be
 * refused at this moment.
 */
import { PARTY_LIMIT, type Company, type Neighbour } from '../net/protocol';
import { spareQty } from '../models/character';
import { COINS, buyPrice, placesFor } from '../models/gear';
import type { GameObject, GameState, MobId, World } from '../models/types';
import { savings } from './bank';
import { bestSkills, inCombat, mobsHere, skillsNow } from './combat';
import { isSupport } from './royalFight';
import { TEMPER_LABELS } from './temper';
import { cardPrice, scholarStock } from './deck';
import { purse, sellable, shopStock } from './shop';
import { peopleHere } from './talk';

export type MenuWho =
  | { kind: 'mob'; id: MobId }
  | { kind: 'local'; id: string }
  | { kind: 'player'; name: string }
  | { kind: 'self' };

export interface MenuEntry {
  label: string;
  /** Run as if typed. Without one, the entry opens their card. */
  command?: string;
}

export interface Menu {
  title: string;
  /** A line under the title: a monster's temper. */
  note?: string;
  entries: MenuEntry[];
}

/** Nothing, once they are no longer here. */
export function menuFor(world: World, state: GameState, who: MenuWho, company?: Company): Menu | undefined {
  if (state.gameOver) return undefined;
  if (who.kind === 'mob') return mobMenu(world, state, who.id);
  if (who.kind === 'local') {
    const person = peopleHere(world, state).find((each) => each.id === who.id);
    return person && localMenu(world, state, person);
  }
  if (who.kind === 'self') return selfMenu(world, state);
  const other = company?.here.find((each) => each.name === who.name);
  return other && playerMenu(world, state, company!, other);
}

/** What helps one person in a fight. Sharing someone's pain is only for a friend. */
function helpWith(world: World, state: GameState, name?: string): MenuEntry[] {
  return skillsNow(world, state)
    .filter((skill) => isSupport(skill) && (name || !skill.guard))
    .map((skill) => ({ label: skill.name, command: `${skill.name.toLowerCase()} on ${name ?? 'me'}` }));
}

function selfMenu(world: World, state: GameState): Menu {
  return {
    title: state.character.name,
    entries: [{ label: 'Character menu' }, ...helpWith(world, state), { label: 'Score', command: 'score' }],
  };
}

function mobMenu(world: World, state: GameState, id: MobId): Menu | undefined {
  const mob = mobsHere(world, state).find((each) => each.id === id);
  if (!mob) return undefined;
  const { shortName, name } = mob.def;
  const fighting = inCombat(world, state);
  const strike = fighting
    ? state.combatTarget === id ? [] : [{ label: `Aim at the ${shortName}`, command: `aim ${shortName}` }]
    : [{ label: `Attack the ${shortName}`, command: `attack ${shortName}` }];
  const skills = fighting
    ? skillsNow(world, state)
        .filter((skill) => !isSupport(skill))
        .map((skill) => ({ label: skill.all ? `${skill.name} (every foe)` : skill.name, command: `${skill.name.toLowerCase()} on ${shortName}` }))
    : bestSkills(world, state, id).map((skill) => ({
        label: skill.name,
        command: `attack ${shortName} with ${skill.name.toLowerCase()}`,
      }));
  return {
    title: name,
    note: mob.state.engaged ? 'fighting you' : TEMPER_LABELS[mob.def.hostility],
    entries: [
      ...strike,
      ...skills,
      { label: 'Consider', command: `consider ${shortName}` },
      { label: 'Look', command: `look ${shortName}` },
    ],
  };
}

function localMenu(world: World, state: GameState, person: GameObject): Menu {
  const who = person.shortName;
  const entries: MenuEntry[] = [{ label: 'Look', command: `look ${who}` }];
  // Nobody trades, banks or chats in the middle of a fight.
  if (state.combat || inCombat(world, state)) return { title: person.name, entries };

  const coins = purse(state);
  if (person.shop) {
    const prices = [
      ...shopStock(world, state, person).map(buyPrice),
      ...(person.shop.cards ? scholarStock(state).map(cardPrice) : []),
    ];
    entries.push({ label: 'List what is for sale', command: 'list' });
    if (prices.some((price) => price <= coins)) entries.push({ label: 'Buy…' });
    for (const item of shopStock(world, state, person)) {
      const place = placesFor(item)[0];
      const worn = place && state.character.equipment[place];
      if (worn && worn !== item.id) entries.push({ label: `Compare the ${item.shortName}`, command: `compare ${item.shortName}` });
    }
    if (sellable(world, state).length > 0) entries.push({ label: 'Sell…' });
  }
  if (person.teller) {
    entries.push({ label: 'Bank balance', command: 'balance' });
    if (coins > 0) entries.push({ label: 'Deposit all', command: 'deposit all' });
    if (savings(state) > 0) entries.push({ label: 'Withdraw all', command: 'withdraw all' });
    if (coins > 0 || savings(state) > 0) entries.push({ label: 'Another amount…' });
    entries.push({ label: 'Money and things…' });
  }
  entries.push({ label: 'Talk', command: `talk to ${who}` });
  for (const topic of person.topics ?? []) {
    entries.push({ label: `Ask about ${topic.name}`, command: `ask ${who} about ${topic.name}` });
  }
  return { title: person.name, entries };
}

function playerMenu(world: World, state: GameState, company: Company, other: Neighbour): Menu {
  const { name } = other;
  const me = state.character.name;
  const fighting = inCombat(world, state);
  const entries: MenuEntry[] = [
    ...(state.friends?.includes(name) ? helpWith(world, state, name) : []),
    { label: 'Look', command: `look ${name}` },
    { label: 'Consider', command: `consider ${name}` },
  ];

  if (other.synthetic) {
    if (other.synthetic === me.toLowerCase()) entries.push({ label: 'Dismiss', command: `dismiss ${name}` });
    else if (other.synthetic === true && !fighting) entries.push({ label: 'Recruit', command: `recruit ${name}` });
    if (!fighting) entries.push({ label: 'Barter', command: `barter ${name}` });
    if (other.foe && company.group.some((member) => member.name === name)) {
      entries.push({ label: 'Rescue', command: `rescue ${name}` });
    }
    return { title: name, entries };
  }

  // Players do not fight one another. Their foe can be helped with.
  const foe = mobsHere(world, state).find((each) => each.id === other.foe);
  if (foe && !fighting) entries.push({ label: `Help: attack the ${foe.def.shortName}`, command: `attack ${foe.def.shortName}` });
  else if (foe && state.combatTarget !== foe.id) {
    entries.push({ label: `Help: aim at the ${foe.def.shortName}`, command: `aim ${foe.def.shortName}` });
  }

  // Only someone of your group, with something going for them, can be stepped in front of.
  if (other.foe && company.group.some((member) => member.name === name)) {
    entries.push({ label: 'Rescue', command: `rescue ${name}` });
  }

  if (!other.ignores) entries.push({ label: 'Tell…' });

  const hasSpare =
    purse(state) > 0 ||
    state.character.inventory.some(({ itemId }) => {
      const item = world.items[itemId];
      return item && itemId !== COINS && spareQty(state.character, item) > 0;
    });
  if (hasSpare && !fighting && !other.foe && !other.away && !other.ignores) {
    entries.push({ label: 'Give…' }, { label: 'Trade…' });
  }

  const mine = company.group.find((member) => member.name === me);
  const theirs = company.group.some((member) => member.name === name);
  if (theirs) {
    if (company.following === name) entries.push({ label: 'Stop following', command: 'follow stop' });
    else entries.push({ label: 'Follow', command: `follow ${name}` });
    if (mine?.leads) {
      entries.push(
        { label: 'Make group leader', command: `group leader ${name}` },
        { label: 'Put out of the group', command: `group kick ${name}` },
      );
    }
  } else if (!other.grouped && !other.ignores && (!mine || mine.leads) && company.group.length < PARTY_LIMIT) {
    entries.push({ label: 'Invite to group', command: `group invite ${name}` });
  }
  if (other.recruit && !other.ignores) entries.push({ label: 'Invite to guild', command: `guild invite ${name}` });

  entries.push(
    other.ignored
      ? { label: 'Stop ignoring', command: `unignore ${name}` }
      : { label: 'Ignore', command: `ignore ${name}` },
  );
  return { title: name, entries };
}
