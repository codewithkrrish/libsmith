/**
 * Group items by a key, returning a plain object.
 *
 * Keys keep first-seen order (plain-object insertion order). For numeric or
 * symbol keys, or when you need guaranteed order, use {@link groupByMap}.
 *
 * @example
 * groupBy(['one', 'two', 'three'], (w) => w.length)
 * // { 3: ['one', 'two'], 5: ['three'] }
 */
export function groupBy<T, K extends PropertyKey>(
  items: Iterable<T>,
  keyFn: (item: T) => K,
): Record<K, T[]> {
  const out = {} as Record<K, T[]>;
  for (const item of items) {
    const key = keyFn(item);
    const bucket = out[key];
    if (bucket === undefined) {
      out[key] = [item];
    } else {
      bucket.push(item);
    }
  }
  return out;
}

/**
 * Same as {@link groupBy}, but returns a `Map` — keys keep exact insertion
 * order and can be any value, not just strings and numbers.
 *
 * @example
 * groupByMap(users, (u) => u.team) // Map { 'red' => [...], 'blue' => [...] }
 */
export function groupByMap<T, K>(items: Iterable<T>, keyFn: (item: T) => K): Map<K, T[]> {
  const out = new Map<K, T[]>();
  for (const item of items) {
    const key = keyFn(item);
    const bucket = out.get(key);
    if (bucket === undefined) {
      out.set(key, [item]);
    } else {
      bucket.push(item);
    }
  }
  return out;
}
