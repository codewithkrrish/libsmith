/**
 * Clamp `value` into the inclusive range [`min`, `max`].
 *
 * @example
 * clamp(120, 0, 100) // 100
 * clamp(-5, 0, 100)  // 0
 * clamp(42, 0, 100)  // 42
 */
export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value) || !Number.isFinite(min) || !Number.isFinite(max)) {
    throw new TypeError('clamp expects finite numbers');
  }
  if (min > max) {
    throw new RangeError('clamp expects min to be less than or equal to max');
  }
  return Math.min(Math.max(value, min), max);
}
