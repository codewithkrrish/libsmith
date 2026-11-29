import { describe, expect, it } from 'vitest';
import { slugify } from '../src/slugify.js';

describe('slugify', () => {
  it('turns a heading into a lowercase hyphen slug', () => {
    expect(slugify('Hello, World!')).toBe('hello-world');
  });

  it('keeps digits and drops everything else', () => {
    expect(slugify('Version 2.0 — Final!')).toBe('version-2-0-final');
  });

  it('collapses repeated separators and trims the ends', () => {
    expect(slugify('  --a  b--  ')).toBe('a-b');
  });

  it('honours a custom separator', () => {
    expect(slugify('Hello World', { separator: '_' })).toBe('hello_world');
  });

  it('honours lowercase: false', () => {
    expect(slugify('Hello World', { lowercase: false })).toBe('Hello-World');
  });

  it('cuts at maxLength without leaving a trailing separator', () => {
    expect(slugify('a very long title', { maxLength: 8 })).toBe('a-very');
  });

  it('returns an empty string for input with no letters or digits', () => {
    expect(slugify('!!!')).toBe('');
  });

  it('throws a TypeError for non-string input', () => {
    // @ts-expect-error deliberate misuse, testing the guard
    expect(() => slugify(42)).toThrow(TypeError);
  });
});
