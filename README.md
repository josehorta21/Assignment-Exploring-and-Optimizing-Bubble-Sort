# Bubble Sort — Implementation and Analysis 🫧

Bubble Sort algorithm implemented in JavaScript with both basic and optimized versions, comprehensive test cases, and performance analysis. Built as a coursework assignment exploring iterative comparison sorting.

## 🚀 Getting Started

```bash
npm install
npm test     # all tests pass
npm start    # demo with all required cases + optimization comparison
```

## 📂 Project Structure

```
bubble-sort/
├── README.md
├── package.json
├── src/
│   ├── bubbleSort.js          # ⭐ 5 implementations:
│   │                          #    - bubbleSort (basic)
│   │                          #    - bubbleSortOptimized (early-exit)
│   │                          #    - bubbleSortDescending
│   │                          #    - instrumented versions (for metrics)
│   └── demo.js                # Runs all required cases + perf comparison
├── tests/
│   └── bubbleSort.test.js     # Jest test suite (28 tests)
└── docs/
    └── Report.pdf             # ⭐ Full analysis report
```

## 🧠 The Algorithm

Bubble Sort gets its name from the way larger elements "bubble" toward the end of the array. On every pass, adjacent elements are compared and swapped if out of order. After `n-1` passes, the array is sorted.

### Basic version

```js
for (let i = 0; i < n - 1; i++) {
  for (let j = 0; j < n - 1 - i; j++) {
    if (arr[j] > arr[j + 1]) {
      [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
    }
  }
}
```

### Optimized version (early exit)

```js
for (let i = 0; i < n - 1; i++) {
  let swapped = false;
  for (let j = 0; j < n - 1 - i; j++) {
    if (arr[j] > arr[j + 1]) {
      [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      swapped = true;
    }
  }
  if (!swapped) break;  // ← the optimization
}
```

If a complete pass produces no swaps, the array is sorted and we can exit early. This turns the **best case from O(n²) to O(n)**.

## ⏱️ Complexity Analysis

| Case          | Basic Time | Optimized Time | Space |
| ------------- | :--------: | :------------: | :---: |
| Best (sorted) | O(n²)      | **O(n)** ⭐    | O(1)  |
| Average       | O(n²)      | O(n²)          | O(1)  |
| Worst (rev.)  | O(n²)      | O(n²)          | O(1)  |

**Why O(n²):** Two nested loops, each running ~n times. Total comparisons in the worst case: `n(n-1)/2 ≈ n²/2`.

**Why O(1) space:** All work is done in place — just a few loop indices and a temporary variable for the swap.

**Why the optimization helps best case:** With a single pass producing zero swaps, we detect sortedness and exit. That single pass is O(n) comparisons — no nested behavior.

## 🛡️ Stability

Bubble Sort **IS stable** — it preserves the relative order of equal elements. This is because we only swap when `arr[j] > arr[j+1]` (strict inequality). Equal elements never get swapped past each other, so their original order is preserved.

This is in contrast to Selection Sort, which is NOT stable because its swap step can move elements past equals.

## ✅ Test Cases

All required test cases from the assignment specification are implemented (28 tests total):

| # | Description | Result |
|---|-------------|--------|
| 1 | Randomly generated integers | ✅ Pass |
| 2 | Already sorted (best case) | ✅ Pass |
| 3 | Sorted descending (worst case) | ✅ Pass |
| 4 | All elements identical | ✅ Pass |
| 5a | Empty array | ✅ Pass |
| 5b | Single element | ✅ Pass |

Plus tests for the optimized version's early-exit behavior, stability with equal-keyed objects, the descending variant, and cross-validation against `Array.prototype.sort`.

## 📄 Report

See [`docs/Report.pdf`](docs/Report.pdf) for the full report covering implementation, test results, complexity analysis, stability discussion, and optimization observations.
