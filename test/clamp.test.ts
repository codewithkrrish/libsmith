import { describe, expect, it } from 'vitest';
import { clamp } from '../src/clamp.js';

describe('clamp', () => {
  it('returns the value when inside the range', () => {
    expect(clamp(42, 0, 100)).toBe(42);
  });

  it('returns the bounds at and beyond the edges', () => {
    expect(clamp(0, 0, 100)).toBe(0);
    expect(clamp(100, 0, 100)).toBe(100);
    expect(clamp(120, 0, 100)).toBe(100);
    expect(clamp(-5, 0, 100)).toBe(0);
  });

  it('works with negative ranges', () => {
    expect(clamp(-50, -100, -10)).toBe(-50);
    expect(clamp(0, -100, -10)).toBe(-10);
  });

  it('throws when min is greater than max', () => {
    expect(() => clamp(5, 10, 0)).toThrow(RangeError);
  });

  it('throws on NaN or Infinity', () => {
    expect(() => clamp(Number.NaN, 0, 100)).toThrow(TypeError);
    expect(() => clamp(5, 0, Number.POSITIVE_INFINITY)).toThrow(TypeError);
  });
});
