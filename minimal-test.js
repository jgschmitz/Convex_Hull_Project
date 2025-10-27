import { computeConvexHull } from './src/convex-hull.js';

console.log('Direct test of error handling:');

// Test 1: Valid input - should work
console.log('Test 1 - Valid points:');
try {
  const result = computeConvexHull([{x: 0, y: 0}, {x: 1, y: 1}]);
  console.log('✅ Success:', result.length, 'points');
} catch (e) {
  console.log('❌ Unexpected error:', e.message);
}

// Test 2: Invalid input - missing y
console.log('\nTest 2 - Missing y property:');
try {
  computeConvexHull([{x: 1}]);
  console.log('❌ No error thrown - THIS IS WRONG');
} catch (e) {
  console.log('✅ Error thrown correctly:', e.message);
}

// Test 3: Check the actual structure
const testPoint = {x: 1};
console.log('\nTest 3 - Point analysis:');
console.log('Point:', testPoint);
console.log("Has 'y' property:", 'y' in testPoint);
console.log('y value:', testPoint.y);
console.log('typeof y:', typeof testPoint.y);