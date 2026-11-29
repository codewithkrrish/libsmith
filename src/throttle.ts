export interface ThrottleOptions {
  /** Run on the leading edge of the window. Defaults to `true`. */
  leading?: boolean;
  /** Run once more on the trailing edge with the latest args. Defaults to `true`. */
  trailing?: boolean;
}

export interface ThrottledFunction<Args extends unknown[]> {
  (...args: Args): void;
  /** Drop any trailing call that is still waiting. */
  cancel(): void;
}

/**
 * Return a version of `fn` that runs at most once per `waitMs` window.
 *
 * With the defaults, the first call runs immediately and the last call inside
 * the window runs once the window ends. Set `leading: false` to wait for the
 * trailing edge instead.
 *
 * @example
 * const onScroll = throttle(() => updatePosition(), 100);
 * window.addEventListener('scroll', onScroll);
 */
export function throttle<Args extends unknown[]>(
  fn: (...args: Args) => void,
  waitMs: number,
  options: ThrottleOptions = {},
): ThrottledFunction<Args> {
  if (typeof fn !== 'function') {
    throw new TypeError('throttle expects a function');
  }
  if (!Number.isFinite(waitMs) || waitMs < 0) {
    throw new RangeError('throttle expects waitMs to be a number >= 0');
  }

  const leading = options.leading ?? true;
  const trailing = options.trailing ?? true;

  let timer: ReturnType<typeof setTimeout> | undefined;
  let lastArgs: Args | undefined;
  // Last time fn actually ran. Starts "long ago" so the first call fires.
  let lastRun = 0;

  const invoke = (now: number): void => {
    lastRun = now;
    if (lastArgs !== undefined) {
      const args = lastArgs;
      lastArgs = undefined;
      fn(...args);
    }
  };

  const throttled = (...args: Args): void => {
    const now = Date.now();
    const elapsed = now - lastRun;
    lastArgs = args;

    if (timer !== undefined) {
      // A trailing call is already queued; latest args win.
      return;
    }

    if (elapsed >= waitMs) {
      if (leading) {
        invoke(now);
      } else if (trailing) {
        timer = setTimeout(() => {
          timer = undefined;
          invoke(Date.now());
        }, waitMs);
      }
      return;
    }

    if (trailing) {
      timer = setTimeout(() => {
        timer = undefined;
        invoke(Date.now());
      }, waitMs - elapsed);
    }
  };

  throttled.cancel = (): void => {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
    lastArgs = undefined;
  };

  return throttled;
}
