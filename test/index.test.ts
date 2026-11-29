import { describe, expect, it } from 'vitest';
import * as lib from '../src/index.js';

describe('public exports', () => {
  it('exposes every helper from the entry point', () => {
    expect(typeof lib.slugify).toBe('function');
    expect(typeof lib.debounce).toBe('function');
    expect(typeof lib.throttle).toBe('function');
    expect(typeof lib.clamp).toBe('function');
    expect(typeof lib.deepMerge).toBe('function');
    expect(typeof lib.isPlainObject).toBe('function');
    expect(typeof lib.groupBy).toBe('function');
    expect(typeof lib.groupByMap).toBe('function');
  });

  it('the entry point round-trips a real call', () => {
    expect(lib.slugify('Lib Smith!')).toBe('lib-smith');
    expect(lib.clamp(7, 0, 5)).toBe(5);
  });
});
