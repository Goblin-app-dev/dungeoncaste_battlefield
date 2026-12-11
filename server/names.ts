/** A character's name with its capitals: the first letter, and the first after each underscore. */
export const shownName = (name: string): string =>
  name.toLowerCase().replace(/(^|_)([a-z])/g, (_, before: string, letter: string) => before + letter.toUpperCase());
