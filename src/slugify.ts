export interface SlugifyOptions {
  /** Character used between words. Defaults to `'-'`. */
  separator?: string;
  /** Lowercase the result. Defaults to `true`. */
  lowercase?: boolean;
  /** Cut the slug to this many characters, trimming any trailing separator. */
  maxLength?: number;
}

/**
 * Turn a heading or title into a URL-friendly slug.
 *
 * @example
 * slugify('Hello, World!') // 'hello-world'
 * slugify('Hello, World!', { separator: '_' }) // 'hello_world'
 * slugify('A very long title', { maxLength: 8 }) // 'a-very'
 */
export function slugify(input: string, options: SlugifyOptions = {}): string {
  if (typeof input !== 'string') {
    throw new TypeError('slugify expects a string');
  }

  const separator = options.separator ?? '-';
  const lowercase = options.lowercase ?? true;

  let slug = input.trim();
  if (lowercase) {
    slug = slug.toLowerCase();
  }

  // Anything that is not a letter or digit becomes a separator run.
  slug = slug.replace(/[^a-z0-9]+/gi, separator);
  // Collapse runs of the separator and strip it from both ends.
  const escaped = separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  slug = slug.replace(new RegExp(`${escaped}{2,}`, 'g'), separator);
  slug = slug.replace(new RegExp(`^${escaped}|${escaped}$`, 'g'), '');

  if (options.maxLength !== undefined && slug.length > options.maxLength) {
    const cut = slug.slice(0, options.maxLength);
    // Don't leave a half-word: cut back to the last separator inside the cut.
    const lastSep = cut.lastIndexOf(separator);
    slug = lastSep > 0 ? cut.slice(0, lastSep) : cut.replace(new RegExp(`${escaped}$`), '');
  }

  return slug;
}
