import type { Accounts } from './accounts';

type Order = (accounts: Accounts, name: string) => string | undefined;

/** What the command line can do to accounts, while the server is not running. Nothing means it failed. */
const ORDERS: Record<string, Order> = {
  'forget-password': (accounts, name) =>
    accounts.forget(name)
      ? `${name} can now choose New account with the same name, and a new password, to carry on. Do it soon: anyone else could.`
      : undefined,
  'make-admin': (accounts, name) =>
    accounts.setAdmin(name) ? `The account ${name} now looks after the game. Whoever did before does not.` : undefined,
};

/** The outcome of `npm run server -- <order> <account>`, or nothing if the words are not an order. */
export function orderOnAccounts(accounts: Accounts, [order = '', name = '']: string[]): { ok: boolean; text: string } | undefined {
  if (!Object.hasOwn(ORDERS, order)) return undefined;
  const text = ORDERS[order]!(accounts, name);
  return text ? { ok: true, text } : { ok: false, text: `There is no account called ${name || '(no name given)'}.` };
}
