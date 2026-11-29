import { describe, expect, it } from 'vitest';
import { deepMerge, isPlainObject } from '../src/deep-merge.js';

describe('isPlainObject', () => {
  it('accepts object literals', () => {
    expect(isPlainObject({})).toBe(true);
    expect(isPlainObject({ a: 1 })).toBe(true);
  });

  it('rejects arrays, dates, null and primitives', () => {
    expect(isPlainObject([])).toBe(false);
    expect(isPlainObject(new Date())).toBe(false);
    expect(isPlainObject(null)).toBe(false);
    expect(isPlainObject('x')).toBe(false);
    expect(isPlainObject(42)).toBe(false);
  });
});

describe('deepMerge', () => {
  it('merges nested objects key by key', () => {
    expect(deepMerge({ a: { x: 1, y: 2 } }, { a: { y: 3 } })).toEqual({
      a: { x: 1, y: 3 },
    });
  });

  it('later sources win on scalar conflicts', () => {
    expect(deepMerge({ a: 1 }, { a: 2 }, { a: 3 })).toEqual({ a: 3 });
  });

  it('replaces arrays instead of merging them', () => {
    expect(deepMerge({ list: [1, 2] }, { list: [3] })).toEqual({ list: [3] });
  });

  it('never mutates its inputs', () => {
    const target = { a: { x: 1 }, list: [1] };
    const source = { a: { y: 2 }, list: [2] };
    const result = deepMerge(target, source);

    expect(result).toEqual({ a: { x: 1, y: 2 }, list: [2] });
    expect(target).toEqual({ a: { x: 1 }, list: [1] });
    expect(source).toEqual({ a: { y: 2 }, list: [2] });
    expect(result.a).not.toBe(target.a);
    expect(result.list).not.toBe(source.list);
  });

  it('merges an empty target into a copy of the source', () => {
    const source = { a: { b: 1 } };
    const result = deepMerge({} as typeof source, source);
    expect(result).toEqual(source);
    expect(result.a).not.toBe(source.a);
  });
});
