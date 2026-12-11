import { randomBytes, randomInt, scrypt, scryptSync, timingSafeEqual } from 'node:crypto';
import { MOST_CHARACTERS, PASSWORD_LEAST, PASSWORD_MOST, type Credentials } from '../src/net/protocol';

/** A password is never kept: only what it hashes to, with its own salt. */
interface Secret {
  salt: string;
  hash: string;
}

export interface AccountsFile {
  /** By lower-case name. */
  secrets: [string, Secret][];
  /** Whose characters are whose, as names in lower case. */
  characters: [string, string[]][];
  /** Whoever signed up first looks after the game, as in older MUDs. */
  admin?: string;
  /** Closed accounts, and why. */
  banned?: [string, string][];
  /** Accounts nobody hears. */
  muted?: string[];
  /** Whether new accounts can be made. They can, unless this says not. */
  newcomers?: boolean;
}

const COST = { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
/** Underscores only between letters and numbers. */
const NAME = /^[a-z0-9][a-z0-9_]{0,14}[a-z0-9]$/;
/** Letters and numbers that cannot be mistaken for one another. */
const TEMPORARY = 'abcdefghjkmnpqrstuvwxyz23456789';
const TRIES = 5;
const TRIES_WITHIN_MS = 60_000;

function hashOf(password: string, salt: string): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    scrypt(password.normalize('NFKC'), salt, 32, COST, (error, key) => (error ? reject(error) : resolve(key))),
  );
}

async function secretFor(password: string): Promise<Secret> {
  const salt = randomBytes(16).toString('hex');
  return { salt, hash: (await hashOf(password, salt)).toString('hex') };
}

function passwordTrouble(password: string): string | undefined {
  if (password.length > PASSWORD_MOST) return `A password is ${PASSWORD_MOST} characters at most.`;
  return password.length < PASSWORD_LEAST ? `A password is ${PASSWORD_LEAST} characters or more.` : undefined;
}

function same(a: Buffer, b: Buffer): boolean {
  return a.length === b.length && timingSafeEqual(a, b);
}

export class Accounts {
  private readonly secrets: Map<string, Secret>;
  private readonly characters: Map<string, string[]>;
  private admin: string | undefined;
  private readonly banned: Map<string, string>;
  private readonly muted: Set<string>;
  newcomers: boolean;
  /** What a page shows in place of the password after a reload. Forgotten when the server stops. */
  private readonly tokens = new Map<string, string>();
  private readonly tries = new Map<string, number[]>();

  constructor(file?: AccountsFile) {
    this.secrets = new Map(file?.secrets);
    this.characters = new Map(file?.characters);
    this.admin = file?.admin;
    this.banned = new Map(file?.banned);
    this.muted = new Set(file?.muted);
    this.newcomers = file?.newcomers ?? true;
  }

  /** A token for the page to keep, or why they may not come in. */
  async signIn(name: string, given: Credentials): Promise<{ token: string } | string> {
    const key = name.trim().toLowerCase();
    const pass = await this.check(key, given);
    // Only whoever has the password is told that it is closed.
    return typeof pass === 'string' ? pass : (this.banText(key) ?? pass);
  }

  private async check(key: string, given: Credentials): Promise<{ token: string } | string> {
    if (given.how === 'token') {
      const token = this.tokens.get(key);
      return token && same(Buffer.from(token), Buffer.from(given.token))
        ? { token }
        : 'Please sign in again.';
    }

    const { password } = given;
    if (given.how === 'new') {
      if (!NAME.test(key)) return 'An account name is 2 to 16 letters or numbers. It may have underscores inside, but not at the ends.';
      if (this.secrets.has(key)) return 'That name is taken. If it is yours, sign in.';
      // The first is whoever looks after it, and one with characters has only forgotten a password.
      if (!this.newcomers && this.admin && !this.characters.has(key)) return 'No new accounts are being made. Ask whoever runs the game.';
      const trouble = passwordTrouble(password);
      if (trouble) return trouble;
      const secret = await secretFor(password);
      // Someone may have taken the name meanwhile.
      if (this.secrets.has(key)) return 'That name is taken. If it is yours, sign in.';
      this.secrets.set(key, secret);
      this.admin ??= key;
      return this.newToken(key);
    }

    if (!this.secrets.has(key)) return 'There is no account of that name. To make one, choose New account.';
    return (await this.passwordWrong(key, password)) ?? this.newToken(key);
  }

  /** Why a password will not do, if it will not. */
  private async passwordWrong(key: string, password: string): Promise<string | undefined> {
    const secret = this.secrets.get(key);
    if (!secret) return 'There is no account of that name.';
    const now = Date.now();
    const recent = (this.tries.get(key) ?? []).filter((at) => now - at < TRIES_WITHIN_MS);
    if (recent.length >= TRIES) return 'Too many tries. Wait a minute.';
    // Counted before the slow part, so many at once gain nothing.
    this.tries.set(key, [...recent, now]);
    const hash = password.length <= PASSWORD_MOST ? await hashOf(password, secret.salt) : Buffer.alloc(0);
    if (!same(hash, Buffer.from(secret.hash, 'hex'))) return 'That is not the password.';
    this.tries.delete(key);
    return undefined;
  }

  /** Gives a new token, and the old one is worth nothing from then on. */
  async changePassword(account: string, old: string, password: string): Promise<{ token: string } | string> {
    const key = account.trim().toLowerCase();
    const trouble = passwordTrouble(password) ?? (await this.passwordWrong(key, old));
    if (trouble) return trouble;
    this.secrets.set(key, await secretFor(password));
    this.tokens.delete(key);
    return this.newToken(key);
  }

  /** A new password for someone who has lost theirs. Told once: only what it hashes to is kept. */
  resetPassword(account: string): string | undefined {
    const key = account.trim().toLowerCase();
    if (!this.secrets.has(key)) return undefined;
    const password = Array.from({ length: PASSWORD_LEAST + 4 }, () => TEMPORARY[randomInt(TEMPORARY.length)]).join('');
    const salt = randomBytes(16).toString('hex');
    this.secrets.set(key, { salt, hash: scryptSync(password.normalize('NFKC'), salt, 32, COST).toString('hex') });
    this.tokens.delete(key);
    this.tries.delete(key);
    return password;
  }

  charactersOf(account: string): string[] {
    return this.characters.get(account.trim().toLowerCase()) ?? [];
  }

  owns(account: string, character: string): boolean {
    return this.charactersOf(account).includes(character.trim().toLowerCase());
  }

  /** Why a character cannot be added, or nothing if it has been. The realm has allowed the name. */
  addCharacter(account: string, character: string): string | undefined {
    const name = character.trim().toLowerCase();
    const own = this.charactersOf(account);
    if (own.length >= MOST_CHARACTERS) return `An account holds ${MOST_CHARACTERS} characters.`;
    if ([...this.characters.values()].some((names) => names.includes(name))) return 'That name is taken.';
    this.characters.set(account.trim().toLowerCase(), [...own, name]);
    return undefined;
  }

  removeCharacter(account: string, character: string): void {
    const name = character.trim().toLowerCase();
    this.characters.set(account.trim().toLowerCase(), this.charactersOf(account).filter((each) => each !== name));
  }

  isAdmin(name: string): boolean {
    return this.admin === name.trim().toLowerCase();
  }

  /** Hands the care of the game to another account. It must exist already. */
  setAdmin(name: string): boolean {
    const key = name.trim().toLowerCase();
    if (!this.secrets.has(key)) return false;
    this.admin = key;
    // Nobody who looks after the game is shut out of it.
    this.banned.delete(key);
    this.muted.delete(key);
    return true;
  }

  /** Whose character this is, or the account of that name. */
  accountOf(name: string): string | undefined {
    const key = name.trim().toLowerCase();
    const owner = [...this.characters].find(([, names]) => names.includes(key))?.[0];
    return owner ?? (this.secrets.has(key) ? key : undefined);
  }

  ban(account: string, reason: string): void {
    this.banned.set(account.trim().toLowerCase(), reason);
  }

  unban(account: string): boolean {
    return this.banned.delete(account.trim().toLowerCase());
  }

  /** What someone who is banned is told. */
  banText(account: string): string | undefined {
    const reason = this.banned.get(account.trim().toLowerCase());
    return reason === undefined ? undefined : `This account has been closed.${reason && ` ${reason}`}`;
  }

  isMuted(account: string): boolean {
    return this.muted.has(account.trim().toLowerCase());
  }

  setMuted(account: string, muted: boolean): void {
    const key = account.trim().toLowerCase();
    if (muted) this.muted.add(key);
    else this.muted.delete(key);
  }

  shutOut(): { banned: [string, string][]; muted: string[] } {
    return { banned: [...this.banned], muted: [...this.muted] };
  }

  /** For a forgotten password: the name can be claimed again, and keeps its characters. */
  forget(name: string): boolean {
    return this.secrets.delete(name.trim().toLowerCase());
  }

  toFile(): AccountsFile {
    return {
      secrets: [...this.secrets],
      characters: [...this.characters],
      ...(this.admin ? { admin: this.admin } : {}),
      ...this.shutOut(),
      newcomers: this.newcomers,
    };
  }

  /** One for the account, so signing in on a second page does not sign out the first. */
  private newToken(key: string): { token: string } {
    const token = this.tokens.get(key) ?? randomBytes(32).toString('hex');
    this.tokens.set(key, token);
    return { token };
  }
}
