export type PlainObject = Record<string, unknown>;

/** True for `{}`-style objects — not arrays, dates, class instances or null. */
export function isPlainObject(value: unknown): value is PlainObject {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * Deep-merge any number of plain objects into a fresh object.
 *
 * Plain objects merge key by key; everything else (arrays, dates, primitives)
 * is replaced by the later value. Inputs are never mutated — the result is
 * always a new object, so it is safe to merge frozen config objects.
 *
 * @example
 * deepMerge({ a: { x: 1, y: 2 } }, { a: { y: 3 } })
 * // { a: { x: 1, y: 3 } }
 */
export function deepMerge<T extends PlainObject>(target: T, ...sources: PlainObject[]): T {
  const out: PlainObject = {};

  const assign = (key: string, value: unknown): void => {
    const existing = out[key];
    if (isPlainObject(existing) && isPlainObject(value)) {
      out[key] = deepMerge(existing, value);
    } else if (isPlainObject(value)) {
      out[key] = deepMerge({}, value);
    } else if (Array.isArray(value)) {
      // Arrays replace, they never merge — merging lists by index is a bug factory.
      out[key] = [...value];
    } else {
      out[key] = value;
    }
  };

  for (const [key, value] of Object.entries(target)) {
    assign(key, value);
  }
  for (const source of sources) {
    for (const [key, value] of Object.entries(source)) {
      assign(key, value);
    }
  }

  return out as T;
}
