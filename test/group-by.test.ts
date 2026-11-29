import { describe, expect, it } from 'vitest';
import { groupBy, groupByMap } from '../src/group-by.js';

describe('groupBy', () => {
  it('groups strings by length', () => {
    expect(groupBy(['one', 'two', 'three'], (w) => w.length)).toEqual({
      3: ['one', 'two'],
      5: ['three'],
    });
  });

  it('returns an empty object for empty input', () => {
    expect(groupBy([], (x: number) => x)).toEqual({});
  });

  it('works with any iterable, not just arrays', () => {
    const set = new Set([1, 2, 3, 4]);
    expect(groupBy(set, (n) => (n % 2 === 0 ? 'even' : 'odd'))).toEqual({
      odd: [1, 3],
      even: [2, 4],
    });
  });
});

describe('groupByMap', () => {
  it('returns a Map keyed by the group key', () => {
    const users = [
      { name: 'a', team: 'red' },
      { name: 'b', team: 'blue' },
      { name: 'c', team: 'red' },
    ];
    const result = groupByMap(users, (u) => u.team);
    expect(result.get('red')).toEqual([
      { name: 'a', team: 'red' },
      { name: 'c', team: 'red' },
    ]);
    expect(result.get('blue')).toEqual([{ name: 'b', team: 'blue' }]);
  });

  it('keeps keys in first-seen order', () => {
    const result = groupByMap(['b', 'a', 'b', 'c'], (s) => s);
    expect([...result.keys()]).toEqual(['b', 'a', 'c']);
  });
});
