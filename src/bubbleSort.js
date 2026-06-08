/**
 * Bubble Sort — sorts an array of integers in ascending order, in place.
 *
 * HOW IT WORKS:
 * Bubble Sort gets its name from the way larger elements "bubble" toward the
 * end of the array on each pass. On every pass, we compare each adjacent pair
 * of elements and swap them if they are in the wrong order. After one full
 * pass, the largest unsorted element is guaranteed to be at the end. After
 * n-1 passes, the entire array is sorted.
 *
 * Visual trace with [5, 1, 4, 2, 8]:
 *   Pass 1:
 *     [5, 1, 4, 2, 8]  →  compare 5,1  →  swap   →  [1, 5, 4, 2, 8]
 *     [1, 5, 4, 2, 8]  →  compare 5,4  →  swap   →  [1, 4, 5, 2, 8]
 *     [1, 4, 5, 2, 8]  →  compare 5,2  →  swap   →  [1, 4, 2, 5, 8]
 *     [1, 4, 2, 5, 8]  →  compare 5,8  →  ok     →  [1, 4, 2, 5, 8]
 *     After pass 1: 8 is in its final position.
 *   Pass 2:
 *     [1, 4, 2, 5, 8]  →  compare 1,4  →  ok
 *     [1, 4, 2, 5, 8]  →  compare 4,2  →  swap   →  [1, 2, 4, 5, 8]
 *     [1, 2, 4, 5, 8]  →  compare 4,5  →  ok
 *     After pass 2: array is fully sorted.
 *
 * COMPLEXITY (basic version):
 *   - Time:  O(n²) in best, average, and worst case
 *   - Space: O(1) — sorts in place, no auxiliary arrays
 *
 * STABILITY: Bubble Sort IS stable. We only swap when arr[j] > arr[j+1]
 * (strict inequality), never on equality, so equal elements never cross
 * each other and their relative order is preserved.
 *
 * @param {number[]} arr - The array to sort (mutated in place)
 * @returns {number[]} The same array reference, now sorted ascending
 */
function bubbleSort(arr) {
  // Edge case: empty array or single element is already sorted
  if (arr.length <= 1) return arr;

  const n = arr.length;

  // Outer loop — controls the number of passes (n-1 in the worst case)
  for (let i = 0; i < n - 1; i++) {
    // Inner loop — compares adjacent pairs and swaps if out of order.
    // We stop at n-1-i because after i passes, the last i elements are
    // already in their final positions (the largest "bubbled" to the end).
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap arr[j] and arr[j+1] using array destructuring
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }

  return arr;
}

/**
 * Bubble Sort — OPTIMIZED version with early exit detection.
 *
 * THE OPTIMIZATION:
 * If we complete an entire pass without performing any swaps, the array
 * must already be sorted — and we can exit early. This turns the BEST case
 * (already-sorted input) from O(n²) to O(n), because we only need ONE pass
 * to verify nothing needs swapping.
 *
 * The average and worst case remain O(n²), but on nearly-sorted inputs the
 * optimization can save significant work in practice.
 *
 * COMPLEXITY (optimized):
 *   - Best case (already sorted):    O(n)   ← improvement!
 *   - Average case (random):         O(n²)
 *   - Worst case (reverse sorted):   O(n²)
 *   - Space:                         O(1)
 *
 * @param {number[]} arr - The array to sort
 * @returns {number[]} The sorted array
 */
function bubbleSortOptimized(arr) {
  if (arr.length <= 1) return arr;

  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    // Flag — set to true if ANY swap happens during this pass
    let swapped = false;

    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }

    // If no swaps happened, the array is already sorted — bail out early.
    // This is what makes the best case O(n) instead of O(n²).
    if (!swapped) {
      break;
    }
  }

  return arr;
}

/**
 * Bubble Sort — DESCENDING variant.
 *
 * Only one change from the ascending version: the comparison flips from
 * `>` (swap when left is bigger) to `<` (swap when left is smaller).
 *
 * @param {number[]} arr - The array to sort
 * @returns {number[]} The array sorted in descending order
 */
function bubbleSortDescending(arr) {
  if (arr.length <= 1) return arr;

  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      // Changed from `>` to `<` — swap when left is smaller (we want larger first)
      if (arr[j] < arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }

  return arr;
}

/**
 * Instrumented versions — same algorithms, but also count the number of
 * comparisons and swaps performed. Used by the demo/report to demonstrate
 * the performance difference between basic and optimized.
 */
function bubbleSortInstrumented(arr) {
  if (arr.length <= 1) return { arr, comparisons: 0, swaps: 0, passes: 0 };

  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  let passes = 0;

  for (let i = 0; i < n - 1; i++) {
    passes++;
    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++;
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
      }
    }
  }

  return { arr, comparisons, swaps, passes };
}

function bubbleSortOptimizedInstrumented(arr) {
  if (arr.length <= 1) return { arr, comparisons: 0, swaps: 0, passes: 0 };

  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  let passes = 0;

  for (let i = 0; i < n - 1; i++) {
    passes++;
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++;
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        swapped = true;
      }
    }
    if (!swapped) break;
  }

  return { arr, comparisons, swaps, passes };
}

module.exports = {
  bubbleSort,
  bubbleSortOptimized,
  bubbleSortDescending,
  bubbleSortInstrumented,
  bubbleSortOptimizedInstrumented,
};
