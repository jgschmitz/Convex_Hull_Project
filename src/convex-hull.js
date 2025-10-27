/**
 * Modern Convex Hull implementation using Andrew's monotone chain algorithm
 * Runs in O(n log n) time complexity
 */

/**
 * Represents a 2D point
 * @typedef {Object} Point
 * @property {number} x - X coordinate
 * @property {number} y - Y coordinate
 */

/**
 * Compares two points for sorting - lexicographic order (x, then y)
 * @param {Point} a - First point
 * @param {Point} b - Second point  
 * @returns {number} Comparison result
 */
const comparePoints = (a, b) => {
  if (a.x !== b.x) return a.x - b.x;
  return a.y - b.y;
};

/**
 * Computes the cross product of vectors (q-r) and (p-r)
 * Positive if counter-clockwise, negative if clockwise, zero if collinear
 * @param {Point} p - First point
 * @param {Point} q - Second point
 * @param {Point} r - Third point
 * @returns {number} Cross product
 */
const crossProduct = (p, q, r) => {
  return (q.x - r.x) * (p.y - r.y) - (q.y - r.y) * (p.x - r.x);
};

/**
 * Builds half of the convex hull (upper or lower)
 * @param {Point[]} points - Sorted array of points
 * @param {boolean} upper - True for upper hull, false for lower hull
 * @returns {Point[]} Points forming the half hull
 */
const buildHalfHull = (points, upper) => {
  const hull = [];
  const processPoints = upper ? points : [...points].reverse();
  
  for (const point of processPoints) {
    // Remove points that would create a right turn (or straight line)
    while (hull.length >= 2) {
      const [prev, curr] = hull.slice(-2);
      if (crossProduct(point, curr, prev) >= 0) {
        hull.pop();
      } else {
        break;
      }
    }
    hull.push(point);
  }
  
  // Remove the last point to avoid duplication when combining hulls
  hull.pop();
  return hull;
};

/**
 * Computes the convex hull of a set of 2D points
 * Excludes collinear points from the result
 * @param {Point[]} points - Array of points with x and y coordinates
 * @returns {Point[]} Array of points representing the convex hull
 * @throws {Error} If points array is invalid
 */
const computeConvexHull = (points) => {
  // Input validation
  if (!Array.isArray(points)) {
    throw new Error('Points must be an array');
  }
  
  // Validate point structure first, before checking length
  for (const point of points) {
    if (!point || 
        typeof point !== 'object' ||
        !('x' in point) || 
        !('y' in point) ||
        typeof point.x !== 'number' || 
        typeof point.y !== 'number') {
      throw new Error('Each point must have numeric x and y properties');
    }
  }
  
  if (points.length <= 1) {
    return [...points]; // Return copy to avoid mutations
  }
  
  // Sort points lexicographically
  const sortedPoints = [...points].sort(comparePoints);
  
  // Build upper and lower hulls
  const upperHull = buildHalfHull(sortedPoints, true);
  const lowerHull = buildHalfHull(sortedPoints, false);
  
  // Handle the case where all points are collinear
  if (upperHull.length === 1 && lowerHull.length === 1) {
    const [upper] = upperHull;
    const [lower] = lowerHull;
    if (upper.x === lower.x && upper.y === lower.y) {
      return upperHull;
    }
  }
  
  // Combine hulls
  return [...upperHull, ...lowerHull];
};

/**
 * Alternative API that matches the original interface
 * @param {Point[]} points - Array of points
 * @returns {Point[]} Convex hull points
 */
const makeHull = (points) => computeConvexHull(points);

/**
 * Computes convex hull assuming points are already sorted
 * @param {Point[]} sortedPoints - Pre-sorted array of points  
 * @returns {Point[]} Convex hull points
 */
const makeHullPresorted = (sortedPoints) => {
  if (!Array.isArray(sortedPoints)) {
    throw new Error('Points must be an array');
  }
  
  if (sortedPoints.length <= 1) {
    return [...sortedPoints];
  }
  
  // Build upper and lower hulls directly (points already sorted)
  const upperHull = buildHalfHull(sortedPoints, true);
  const lowerHull = buildHalfHull(sortedPoints, false);
  
  // Handle collinear case
  if (upperHull.length === 1 && lowerHull.length === 1) {
    const [upper] = upperHull;
    const [lower] = lowerHull;
    if (upper.x === lower.x && upper.y === lower.y) {
      return upperHull;
    }
  }
  
  return [...upperHull, ...lowerHull];
};

// Export as ES6 modules
export {
  computeConvexHull,
  makeHull,
  makeHullPresorted,
  comparePoints,
  crossProduct
};

// Also provide a default export for convenience
export default {
  computeConvexHull,
  makeHull,
  makeHullPresorted,
  comparePoints,
  crossProduct
};