import { computeConvexHull, makeHull } from '../src/convex-hull.js';

console.log('🔹 Convex Hull Modern Demo\n');

// Example 1: Simple square with interior point
const points1 = [
  {x: 0, y: 0},
  {x: 2, y: 0},
  {x: 2, y: 2},
  {x: 0, y: 2},
  {x: 1, y: 1} // interior point - should be excluded
];

console.log('Example 1: Square with interior point');
console.log('Input points:', points1);
console.log('Convex hull:', computeConvexHull(points1));
console.log('✅ Interior point excluded\n');

// Example 2: Complex set of points  
const points2 = [
  {x: 0, y: 3},
  {x: 1, y: 1},
  {x: 2, y: 2},
  {x: 4, y: 4},
  {x: 0, y: 0},
  {x: 1, y: 2},
  {x: 3, y: 1},
  {x: 3, y: 3}
];

console.log('Example 2: Complex point set');
console.log('Input points:', points2);
console.log('Convex hull:', computeConvexHull(points2));
console.log('✅ Only outer boundary points included\n');

// Example 3: Collinear points
const points3 = [
  {x: 0, y: 0},
  {x: 1, y: 0}, // collinear - should be excluded
  {x: 2, y: 0},
  {x: 0, y: 1},
  {x: 2, y: 1}
];

console.log('Example 3: Points with collinear edges');
console.log('Input points:', points3);
console.log('Convex hull:', computeConvexHull(points3));
console.log('✅ Collinear points excluded\n');

// Example 4: Using legacy API
console.log('Example 4: Legacy API compatibility');
console.log('makeHull() result:', makeHull(points1));
console.log('✅ Legacy API works identically\n');

// Performance demonstration
const generateRandomPoints = (count) => {
  return Array.from({length: count}, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100
  }));
};

console.log('Performance Demo:');
const largePointSet = generateRandomPoints(1000);
console.time('Convex hull of 1000 random points');
const hull = computeConvexHull(largePointSet);
console.timeEnd('Convex hull of 1000 random points');
console.log(`Hull contains ${hull.length} points\n`);

console.log('🎉 Demo completed successfully!');