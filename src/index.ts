/**
 * libsmith — the example library.
 *
 * This is the part you delete and replace with your own code. It ships as a
 * small set of real, tested helpers so the template is never an empty shell:
 * the build, the tests, the types and the docs all have something genuine to
 * chew on from the first `npm run build`.
 */

export { slugify } from './slugify.js';
export type { SlugifyOptions } from './slugify.js';
export { debounce } from './debounce.js';
export type { DebouncedFunction } from './debounce.js';
export { throttle } from './throttle.js';
export type { ThrottledFunction, ThrottleOptions } from './throttle.js';
export { clamp } from './clamp.js';
export { deepMerge, isPlainObject } from './deep-merge.js';
export type { PlainObject } from './deep-merge.js';
export { groupBy, groupByMap } from './group-by.js';
