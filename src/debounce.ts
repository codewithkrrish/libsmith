export interface DebouncedFunction<Args extends unknown[]> {
  (...args: Args): void;
  /** Drop any call that is still waiting. */
  cancel(): void;
  /** Run the waiting call right now, if there is one. */
  flush(): void;
}

/**
 * Return a version of `fn` that only runs after `waitMs` of quiet.
 *
 * The timer restarts on every call, so a function called in a burst fires
 * once, with the arguments from the last call in the burst.
 *
 * @example
 * const save = debounce((text: string) => store.save(text), 300);
 * save('a'); save('ab'); // only 'ab' is saved, 300ms after the last call
 */
export function debounce<Args extends unknown[]>(
  fn: (...args: Args) => void,
  waitMs: number,
): DebouncedFunction<Args> {
  if (typeof fn !== 'function') {
    throw new TypeError('debounce expects a function');
  }
  if (!Number.isFinite(waitMs) || waitMs < 0) {
    throw new RangeError('debounce expects waitMs to be a number >= 0');
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  let lastArgs: Args | undefined;

  const invoke = (): void => {
    timer = undefined;
    if (lastArgs !== undefined) {
      const args = lastArgs;
      lastArgs = undefined;
      fn(...args);
    }
  };

  const debounced = (...args: Args): void => {
    lastArgs = args;
    if (timer !== undefined) {
      clearTimeout(timer);
    }
    timer = setTimeout(invoke, waitMs);
  };

  debounced.cancel = (): void => {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
    lastArgs = undefined;
  };

  debounced.flush = (): void => {
    if (timer !== undefined) {
      clearTimeout(timer);
      invoke();
    }
  };

  return debounced;
}
