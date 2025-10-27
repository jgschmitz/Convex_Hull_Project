/**
 * Simple test runner using Node.js built-in assertions
 */
import { computeConvexHull, makeHull, makeHullPresorted, comparePoints, crossProduct } from './convex-hull.js';
import assert from 'assert';

console.log('🧪 Running Convex Hull Tests...\n');

let testsRun = 0;
let testsPassed = 0;

function test(name, fn) {
  testsRun++;
  try {
    fn();
    testsPassed++;
    console.log(`✅ ${name}`);
  } catch (error) {
    console.log(`❌ ${name}`);
    console.log(`   Error: ${error.message}`);
  }
}

// Test comparePoints
test('comparePoints sorts by x first', () => {
  assert(comparePoints({x: 1, y: 5}, {x: 2, y: 1}) < 0);
  assert(comparePoints({x: 2, y: 1}, {x: 1, y: 5}) > 0);
});

test('comparePoints sorts by y when x equal', () => {
  assert(comparePoints({x: 1, y: 1}, {x: 1, y: 2}) < 0);
  assert(comparePoints({x: 1, y: 2}, {x: 1, y: 1}) > 0);
});

test('comparePoints returns 0 for identical points', () => {
  assert.strictEqual(comparePoints({x: 1, y: 2}, {x: 1, y: 2}), 0);
});

// Test crossProduct
test('crossProduct negative for clockwise turn', () => {
  const result = crossProduct({x: 0, y: 0}, {x: 1, y: 0}, {x: 0, y: 1});
  assert(result < 0);
});

test('crossProduct positive for counter-clockwise turn', () => {
  const result = crossProduct({x: 0, y: 0}, {x: 0, y: 1}, {x: 1, y: 0});
  assert(result > 0);
});

test('crossProduct zero for collinear points', () => {
  const result = crossProduct({x: 0, y: 0}, {x: 1, y: 1}, {x: 2, y: 2});
  assert.strictEqual(result, 0);
});

// Test computeConvexHull
test('handles empty array', () => {
  assert.deepStrictEqual(computeConvexHull([]), []);
});

test('handles single point', () => {
  const result = computeConvexHull([{x: 1, y: 1}]);
  assert.deepStrictEqual(result, [{x: 1, y: 1}]);
});

test('handles triangle', () => {
  const points = [{x: 0, y: 0}, {x: 1, y: 0}, {x: 0.5, y: 1}];
  const result = computeConvexHull(points);
  assert.strictEqual(result.length, 3);
});

test('excludes interior points', () => {
  const points = [{x: 0, y: 0}, {x: 2, y: 0}, {x: 2, y: 2}, {x: 0, y: 2}, {x: 1, y: 1}];
  const result = computeConvexHull(points);
  assert.strictEqual(result.length, 4);
  assert(!result.some(p => p.x === 1 && p.y === 1));
});

test('excludes collinear points', () => {
  const points = [{x: 0, y: 0}, {x: 1, y: 0}, {x: 2, y: 0}, {x: 0, y: 1}, {x: 2, y: 1}];
  const result = computeConvexHull(points);
  assert(!result.some(p => p.x === 1 && p.y === 0));
});

test('handles duplicate points', () => {
  const points = [{x: 0, y: 0}, {x: 0, y: 0}, {x: 1, y: 0}, {x: 0, y: 1}];
  const result = computeConvexHull(points);
  assert.strictEqual(result.length, 3);
});

test('throws error for invalid input', () => {
  assert.throws(() => computeConvexHull(null), /Points must be an array/);
  assert.throws(() => computeConvexHull('not array'), /Points must be an array/);
});

test('throws error for invalid points', () => {
  let error1, error2;
  try {
    computeConvexHull([{x: 1}]);
  } catch (e) {
    error1 = e;
  }
  try {
    computeConvexHull([{y: 1}]);
  } catch (e) {
    error2 = e;
  }
  
  if (!error1) console.log('   No error for {x: 1}');
  if (!error2) console.log('   No error for {y: 1}');
  
  assert(error1, 'Should throw error for missing y property');
  assert(error2, 'Should throw error for missing x property');
  assert(error1.message.includes('numeric x and y properties'));
  assert(error2.message.includes('numeric x and y properties'));
});

test('does not mutate input', () => {
  const points = [{x: 3, y: 1}, {x: 1, y: 2}, {x: 2, y: 0}];
  const originalPoints = JSON.parse(JSON.stringify(points));
  computeConvexHull(points);
  assert.deepStrictEqual(points, originalPoints);
});

// Test legacy API compatibility
test('makeHull works same as computeConvexHull', () => {
  const points = [{x: 0, y: 0}, {x: 2, y: 0}, {x: 2, y: 2}, {x: 0, y: 2}, {x: 1, y: 1}];
  assert.deepStrictEqual(makeHull(points), computeConvexHull(points));
});

test('makeHullPresorted works with sorted points', () => {
  const points = [{x: 0, y: 0}, {x: 0, y: 2}, {x: 2, y: 0}, {x: 2, y: 2}];
  const sortedPoints = [...points].sort(comparePoints);
  const result = makeHullPresorted(sortedPoints);
  assert.strictEqual(result.length, 4);
});

// Edge cases
test('handles horizontal line', () => {
  const points = [{x: 0, y: 1}, {x: 1, y: 1}, {x: 2, y: 1}, {x: 3, y: 1}];
  const result = computeConvexHull(points);
  assert.strictEqual(result.length, 2);
});

test('handles vertical line', () => {
  const points = [{x: 1, y: 0}, {x: 1, y: 1}, {x: 1, y: 2}, {x: 1, y: 3}];
  const result = computeConvexHull(points);
  assert.strictEqual(result.length, 2);
});

// Performance test
test('handles large dataset efficiently', () => {
  const points = Array.from({length: 1000}, (_, i) => ({
    x: Math.cos(i * 0.01) * 100,
    y: Math.sin(i * 0.01) * 100
  }));
  
  const start = Date.now();
  const result = computeConvexHull(points);
  const duration = Date.now() - start;
  
  assert(result.length > 0);
  assert(duration < 100); // Should be very fast
  console.log(`   Performance: ${duration}ms for 1000 points`);
});

console.log(`\n📊 Test Results: ${testsPassed}/${testsRun} tests passed`);

if (testsPassed === testsRun) {
  console.log('🎉 All tests passed!\n');
  process.exit(0);
} else {
  console.log('💥 Some tests failed!\n');
  process.exit(1);
}