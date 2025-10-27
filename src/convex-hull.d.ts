/**
 * TypeScript definitions for Modern Convex Hull implementation
 */

export interface Point {
  x: number;
  y: number;
}

/**
 * Compares two points for sorting - lexicographic order (x, then y)
 * @param a - First point
 * @param b - Second point  
 * @returns Comparison result
 */
export declare function comparePoints(a: Point, b: Point): number;

/**
 * Computes the cross product of vectors (q-r) and (p-r)
 * Positive if counter-clockwise, negative if clockwise, zero if collinear
 * @param p - First point
 * @param q - Second point
 * @param r - Third point
 * @returns Cross product
 */
export declare function crossProduct(p: Point, q: Point, r: Point): number;

/**
 * Computes the convex hull of a set of 2D points
 * Excludes collinear points from the result
 * @param points - Array of points with x and y coordinates
 * @returns Array of points representing the convex hull
 * @throws Error if points array is invalid
 */
export declare function computeConvexHull(points: Point[]): Point[];

/**
 * Alternative API that matches the original interface
 * @param points - Array of points
 * @returns Convex hull points
 */
export declare function makeHull(points: Point[]): Point[];

/**
 * Computes convex hull assuming points are already sorted
 * @param sortedPoints - Pre-sorted array of points  
 * @returns Convex hull points
 */
export declare function makeHullPresorted(sortedPoints: Point[]): Point[];

declare const _default: {
  computeConvexHull: typeof computeConvexHull;
  makeHull: typeof makeHull;
  makeHullPresorted: typeof makeHullPresorted;
  comparePoints: typeof comparePoints;
  crossProduct: typeof crossProduct;
};

export default _default;