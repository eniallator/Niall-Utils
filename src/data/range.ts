import type { RecursionLimit } from "../math/maths.ts";

/**
 * The tuple `[0, 1, ..., N - 1]`, at the type level. Resolves to `number[]` if `N` is not a single
 * numeric literal (e.g. a widened `number`) or exceeds {@link RecursionLimit}.
 */
export type Range<N extends number, A extends unknown[] = []> = number extends N
  ? number[]
  : A["length"] extends RecursionLimit
    ? number[]
    : A["length"] extends N
      ? A
      : Range<N, [...A, A["length"]]>;

/**
 * Builds the array `[0, 1, ..., length - 1]`, typed as the exact tuple {@link Range} for a literal
 * `length` and `number[]` for a widened one.
 * @template N The number of elements.
 * @param {N} length The number of elements.
 * @returns {Range<N>} The indices from `0` up to (but excluding) `length`.
 */
export const typedRange = <const N extends number>(length: N): Range<N> =>
  Array.from({ length }, (_, index) => index) as Range<N>;
