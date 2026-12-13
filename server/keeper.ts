import { COMBAT_BEAT_CHOICES, type CombatBeatMs } from '../src/net/protocol';
import type { Accounts } from './accounts';
import type { Realm } from './realm';

export interface Keeping {
  realm: Realm;
  accounts: Accounts;
  /** Closes every page an account has open. */
  close: (account: string, reason: string) => void;
  /** Copies the world, and says where. */
  backup: () => string;
}

/** `once` is shown and then forgotten, so it is never saved. */
export type Answer = string | { once: string };
type Order = (keeping: Keeping, name: string, more: string) => Answer | undefined;

/** Runs an order against the account behind a name. A character's name comes before an account's. */
const onAccount =
  (act: (keeping: Keeping, account: string, more: string) => Answer): Order =>
  (keeping, name, more) => {
    if (!name) return 'Whom?';
    const account = keeping.accounts.accountOf(name);
    if (!account) return `There is no character or account called ${name}.`;
    if (keeping.accounts.isAdmin(account)) return 'That is you.';
    return act(keeping, account, more);
  };

function setMuted({ realm, accounts }: Keeping, account: string, muted: boolean): void {
  accounts.setMuted(account, muted);
  for (const name of accounts.charactersOf(account)) {
    const player = realm.players.get(name);
    if (!player) continue;
    player.muted = muted;
    realm.tell(player, muted ? 'You have been muted. Nobody will hear you.' : 'You can be heard again.', 'system');
  }
}

/** What whoever looks after the world can type. Nobody else's words come here. */
const ORDERS: Record<string, Order> = {
  announce: ({ realm }, name, more) => {
    const words = `${name} ${more}`.trim();
    if (!words) return 'Announce what?';
    for (const player of realm.players.values()) realm.tell(player, `ANNOUNCEMENT: ${words}`, 'system');
    return `${realm.players.size} told.`;
  },
  // Kicking a door is the engine's business.
  kick: (keeping, name) =>
    keeping.accounts.accountOf(name)
      ? onAccount(({ close }, account) => {
          close(account, 'You have been sent out of the game. You can come back.');
          return `${name} is sent out.`;
        })(keeping, name, '')
      : undefined,
  ban: onAccount(({ accounts, close }, account, reason) => {
    accounts.ban(account, reason);
    close(account, accounts.banText(account)!);
    return `The account ${account} is closed, with every character on it: ${accounts.charactersOf(account).join(', ') || 'none'}. To open it again: unban ${account}.`;
  }),
  unban: onAccount(({ accounts }, account) =>
    accounts.unban(account) ? `The account ${account} is open again.` : `The account ${account} is not banned.`,
  ),
  mute: onAccount((keeping, account) => {
    setMuted(keeping, account, true);
    return `The account ${account} is muted. To undo it: unmute ${account}.`;
  }),
  unmute: onAccount((keeping, account) => {
    setMuted(keeping, account, false);
    return `The account ${account} can be heard.`;
  }),
  resetpassword: onAccount(({ accounts, close }, account) => {
    const password = accounts.resetPassword(account);
    if (!password) return `The account ${account} has no password to reset.`;
    close(account, 'Your password has been reset. Sign in with the new one.');
    return {
      once: `The new password for the account ${account} is ${password} . It is shown only now. Pass it on, and ask them to change it.`,
    };
  }),
  banned: ({ accounts }) => {
    const { banned, muted } = accounts.shutOut();
    return `Banned: ${banned.map(([name, reason]) => (reason ? `${name} (${reason})` : name)).join(', ') || 'nobody'}. Muted: ${muted.join(', ') || 'nobody'}. New accounts: ${accounts.newcomers ? 'allowed' : 'not allowed'}.`;
  },
  newcomers: ({ accounts }, setting) => {
    if (setting === 'on' || setting === 'off') accounts.newcomers = setting === 'on';
    return accounts.newcomers
      ? 'Anyone with the address can make an account. To stop that: newcomers off.'
      : 'Nobody can make a new account. To allow it: newcomers on.';
  },
  combatbeat: ({ realm }, setting) => {
    const clean = Number(setting.replace(/s$/i, ''));
    const ms = Math.round(clean * 1000);
    if (COMBAT_BEAT_CHOICES.includes(ms as CombatBeatMs)) {
      realm.setCombatBeatMs(ms as CombatBeatMs);
      return `Combat beat set to ${(ms / 1000).toFixed(1)}s for everyone.`;
    }
    const offered = COMBAT_BEAT_CHOICES.map((choice) => (choice / 1000).toFixed(1)).join(', ');
    return `Combat beat is ${(realm.combatBeatMs / 1000).toFixed(1)}s. Use combatbeat with one of ${offered}.`;
  },
  backup: ({ backup }) => {
    try {
      return `The world is copied to ${backup()}.`;
    } catch (error) {
      console.error('Could not back up the realm:', error);
      return 'The copy failed. The reason is in the server’s window.';
    }
  },
};

export const KEEPER_WORDS = Object.keys(ORDERS);

/** The answer to an order, or nothing if the words are not one. */
export function keep(keeping: Keeping, input: string): Answer | undefined {
  const [word = '', name = '', ...more] = input.split(/\s+/);
  const order = word.toLowerCase();
  return Object.hasOwn(ORDERS, order) ? ORDERS[order]!(keeping, order === 'announce' ? name : name.toLowerCase(), more.join(' ')) : undefined;
}
