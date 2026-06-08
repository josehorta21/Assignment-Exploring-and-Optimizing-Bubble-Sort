/**
 * demo.js — runs Bubble Sort (basic vs optimized) on all required cases
 * and prints results + performance metrics. Execute with `npm start`.
 */
const {
  bubbleSort,
  bubbleSortOptimized,
  bubbleSortDescending,
  bubbleSortInstrumented,
  bubbleSortOptimizedInstrumented,
} = require('./bubbleSort');

function runCase(name, input, sortFn = bubbleSort) {
  const before = [...input];
  const after = sortFn([...input]);
  console.log(`\n  📋 ${name}`);
  console.log(`     Before: [${before.join(', ')}]`);
  console.log(`     After:  [${after.join(', ')}]`);
}

function runComparison(name, input) {
  const basic = bubbleSortInstrumented([...input]);
  const optimized = bubbleSortOptimizedInstrumented([...input]);
  console.log(`\n  ⚖️  ${name}`);
  console.log(`     Input: [${input.join(', ')}]`);
  console.log(`     Basic:     ${basic.passes} passes, ${basic.comparisons} comparisons, ${basic.swaps} swaps`);
  console.log(`     Optimized: ${optimized.passes} passes, ${optimized.comparisons} comparisons, ${optimized.swaps} swaps`);
  const savings = basic.comparisons - optimized.comparisons;
  if (savings > 0) {
    const pct = ((savings / basic.comparisons) * 100).toFixed(1);
    console.log(`     ✅ Optimization saved ${savings} comparisons (${pct}% fewer)`);
  } else {
    console.log(`     ⚠️  Optimization could not help (same number of operations)`);
  }
}

console.log('═══════════════════════════════════════════════════════════════');
console.log('  Bubble Sort — Demonstration Run');
console.log('═══════════════════════════════════════════════════════════════');

console.log('\n🔢 BASIC BUBBLE SORT — Required test cases');

runCase('Test 1: Randomly generated integers', [5, 1, 4, 2, 8, 9, 3, 7, 6]);
runCase('Test 2: Already sorted ascending (best case)', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
runCase('Test 3: Sorted descending (worst case)', [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
runCase('Test 4: All elements identical', [7, 7, 7, 7, 7, 7]);
runCase('Test 5a: Empty array', []);
runCase('Test 5b: Single element', [42]);
runCase('Bonus: Negative numbers + duplicates', [-3, 5, -1, 5, 0, -3, 2]);

console.log('\n\n🔽 DESCENDING SORT (enhancement)');

runCase('Same random input, sorted descending', [5, 1, 4, 2, 8, 9, 3, 7, 6], bubbleSortDescending);

console.log('\n\n⚡ OPTIMIZATION COMPARISON — basic vs optimized');

runComparison('Best case (already sorted)', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
runComparison('Nearly sorted (one swap needed)', [2, 1, 3, 4, 5, 6, 7, 8, 9, 10]);
runComparison('Random input', [5, 1, 4, 2, 8, 9, 3, 7, 6]);
runComparison('Worst case (reverse sorted)', [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
runComparison('All identical (sorted by definition)', [7, 7, 7, 7, 7, 7, 7, 7, 7, 7]);

console.log('\n');
