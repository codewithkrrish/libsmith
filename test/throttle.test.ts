import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { throttle } from '../src/throttle.js';

describe('throttle', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('runs the first call immediately (leading edge)', () => {
    const fn = vi.fn();
    const throttled = throttle(fn, 200);

    throttled('a');
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith('a');
  });

  it('runs a trailing call once the window ends, with the latest args', () => {
    const fn = vi.fn();
    const throttled = throttle(fn, 200);

    throttled('a');
    throttled('b');
    throttled('c');
    expect(fn).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(200);
    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenLastCalledWith('c');
  });

  it('fires again after the window passes', () => {
    const fn = vi.fn();
    const throttled = throttle(fn, 200);

    throttled('a');
    vi.advanceTimersByTime(250);
    throttled('b');
    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenLastCalledWith('b');
  });

  it('with leading: false, waits for the trailing edge', () => {
    const fn = vi.fn();
    const throttled = throttle(fn, 200, { leading: false });

    throttled('a');
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(200);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith('a');
  });

  it('with trailing: false, never runs a trailing call', () => {
    const fn = vi.fn();
    const throttled = throttle(fn, 200, { trailing: false });

    throttled('a');
    throttled('b');
    vi.advanceTimersByTime(500);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('cancel drops the queued trailing call', () => {
    const fn = vi.fn();
    const throttled = throttle(fn, 200);

    throttled('a');
    throttled('b');
    throttled.cancel();
    vi.advanceTimersByTime(500);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('throws for a negative wait', () => {
    expect(() => throttle(() => {}, -1)).toThrow(RangeError);
  });
});
