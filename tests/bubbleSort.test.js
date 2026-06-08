const {
  bubbleSort,
  bubbleSortOptimized,
  bubbleSortDescending,
  bubbleSortInstrumented,
  bubbleSortOptimizedInstrumented,
} = require('../src/bubbleSort');

describe('bubbleSort — basic ascending sort', () => {
  // ═══════════════════════════════════════════════════════════════════════
  // REQUIRED TEST CASES (from assignment specification)
  // ═══════════════════════════════════════════════════════════════════════

  describe('Required test cases', () => {
    test('Required #1: Randomly generated array of integers', () => {
      const input = [5, 1, 4, 2, 8, 9, 3, 7, 6];
      const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      expect(bubbleSort([...input])).toEqual(expected);
    });

    test('Required #2: Already sorted ascending (best case)', () => {
      const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      expect(bubbleSort([...input])).toEqual(input);
    });

    test('Required #3: Sorted descending (worst case)', () => {
      const input = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
      const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      expect(bubbleSort([...input])).toEqual(expected);
    });

    test('Required #4: All elements identical', () => {
      const input = [7, 7, 7, 7, 7, 7];
      expect(bubbleSort([...input])).toEqual(input);
    });

    test('Required #5a: Empty array', () => {
      expect(bubbleSort([])).toEqual([]);
    });

    test('Required #5b: Single element', () => {
      expect(bubbleSort([42])).toEqual([42]);
    });
  });

  // ═══════════════════════════════════════════════════════════════════════
  // ADDITIONAL ROBUSTNESS TESTS
  // ═══════════════════════════════════════════════════════════════════════

  describe('Additional robustness tests', () => {
    test('Two-element array out of order', () => {
      expect(bubbleSort([2, 1])).toEqual([1, 2]);
    });

    test('Two-element array already sorted', () => {
      expect(bubbleSort([1, 2])).toEqual([1, 2]);
    });

    test('Negative numbers', () => {
      const input = [-5, 3, -10, 0, 7, -2];
      const expected = [-10, -5, -2, 0, 3, 7];
      expect(bubbleSort([...input])).toEqual(expected);
    });

    test('Mixed positives, negatives, and zero', () => {
      const input = [0, -1, 1, -2, 2, -3, 3];
      const expected = [-3, -2, -1, 0, 1, 2, 3];
      expect(bubbleSort([...input])).toEqual(expected);
    });

    test('Duplicates scattered throughout', () => {
      const input = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5];
      const expected = [1, 1, 2, 3, 3, 4, 5, 5, 5, 6, 9];
      expect(bubbleSort([...input])).toEqual(expected);
    });

    test('Sorts in place (returns the same reference)', () => {
      const input = [3, 1, 2];
      const result = bubbleSort(input);
      expect(result).toBe(input);
    });
  });
});

describe('bubbleSortOptimized — with early exit detection', () => {
  describe('Same required test cases — must produce identical results', () => {
    test('Random array', () => {
      expect(bubbleSortOptimized([5, 1, 4, 2, 8, 9, 3])).toEqual([1, 2, 3, 4, 5, 8, 9]);
    });

    test('Already sorted (best case — optimization triggers)', () => {
      expect(bubbleSortOptimized([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
    });

    test('Sorted descending (worst case)', () => {
      expect(bubbleSortOptimized([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
    });

    test('All elements identical', () => {
      expect(bubbleSortOptimized([7, 7, 7, 7, 7])).toEqual([7, 7, 7, 7, 7]);
    });

    test('Empty array', () => {
      expect(bubbleSortOptimized([])).toEqual([]);
    });

    test('Single element', () => {
      expect(bubbleSortOptimized([42])).toEqual([42]);
    });
  });

  describe('Optimization correctness — early exit measurements', () => {
    test('Best case (already sorted): O(n) — single pass with zero swaps', () => {
      const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      const result = bubbleSortOptimizedInstrumented([...input]);
      // The optimized version should exit after exactly ONE pass with no swaps
      expect(result.passes).toBe(1);
      expect(result.swaps).toBe(0);
    });

    test('Basic version on best case still does n-1 passes (no early exit)', () => {
      const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      const result = bubbleSortInstrumented([...input]);
      // The basic version always runs n-1 passes regardless of input
      expect(result.passes).toBe(input.length - 1);
      expect(result.swaps).toBe(0);
    });

    test('Nearly-sorted input — optimized version exits early', () => {
      // 1 swap needed at the start; rest is already sorted
      const input = [2, 1, 3, 4, 5, 6, 7, 8, 9, 10];
      const result = bubbleSortOptimizedInstrumented([...input]);
      // First pass fixes the (2,1) → (1,2) swap
      // Second pass: no swaps → exit early
      expect(result.passes).toBe(2);
      expect(result.swaps).toBe(1);
    });

    test('Worst case (reverse sorted): optimization does NOT help', () => {
      const input = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
      const result = bubbleSortOptimizedInstrumented([...input]);
      // Every pass produces swaps until the very last one
      expect(result.passes).toBe(input.length - 1);
    });
  });
});

describe('bubbleSortDescending — descending order variant', () => {
  test('Random array sorts descending', () => {
    expect(bubbleSortDescending([3, 1, 4, 1, 5, 9, 2, 6])).toEqual([9, 6, 5, 4, 3, 2, 1, 1]);
  });

  test('Already descending stays descending', () => {
    expect(bubbleSortDescending([5, 4, 3, 2, 1])).toEqual([5, 4, 3, 2, 1]);
  });

  test('Ascending input becomes descending', () => {
    expect(bubbleSortDescending([1, 2, 3, 4, 5])).toEqual([5, 4, 3, 2, 1]);
  });

  test('All-equal stays the same', () => {
    expect(bubbleSortDescending([7, 7, 7])).toEqual([7, 7, 7]);
  });
});

describe('Stability — Bubble Sort preserves order of equal elements', () => {
  // Bubble Sort is stable because we only swap when arr[j] > arr[j+1]
  // (strict inequality). Equal elements never get swapped past each other.

  test('Equal-keyed objects keep their original relative order', () => {
    // Each object has a `key` (the sort key) and a `tag` (identity)
    const input = [
      { key: 3, tag: 'a' },
      { key: 1, tag: 'b' },
      { key: 3, tag: 'c' },
      { key: 1, tag: 'd' },
      { key: 2, tag: 'e' },
    ];

    // Adapter: bubble sort by .key
    function bubbleSortByKey(arr) {
      const n = arr.length;
      for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
          if (arr[j].key > arr[j + 1].key) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            swapped = true;
          }
        }
        if (!swapped) break;
      }
      return arr;
    }

    const sorted = bubbleSortByKey([...input]);
    // For key 1: 'b' should come before 'd' (original order preserved)
    // For key 3: 'a' should come before 'c'
    expect(sorted.map((x) => x.tag)).toEqual(['b', 'd', 'e', 'a', 'c']);
  });
});

describe('Cross-validation: bubbleSort agrees with bubbleSortOptimized and Array.sort', () => {
  const testInputs = [
    [[]],
    [[1]],
    [[2, 1]],
    [[3, 1, 2]],
    [[5, 4, 3, 2, 1]],
    [[1, 2, 3, 4, 5]],
    [[7, 7, 7]],
    [[-5, 3, -10, 0, 7, -2]],
    [[5, 1, 4, 2, 8, 9, 3, 7, 6]],
  ];

  test.each(testInputs)('All three implementations agree: %p', (input) => {
    const basic = bubbleSort([...input]);
    const optimized = bubbleSortOptimized([...input]);
    const builtIn = [...input].sort((a, b) => a - b);
    expect(basic).toEqual(builtIn);
    expect(optimized).toEqual(builtIn);
  });
});
