import { 
  computeConvexHull, 
  makeHull, 
  makeHullPresorted,
  comparePoints,
  crossProduct 
} from './convex-hull.js';

describe('ConvexHull', () => {
  describe('comparePoints', () => {
    it('should sort by x coordinate first', () => {
      expect(comparePoints({x: 1, y: 5}, {x: 2, y: 1})).toBeLessThan(0);
      expect(comparePoints({x: 2, y: 1}, {x: 1, y: 5})).toBeGreaterThan(0);
    });

    it('should sort by y coordinate when x coordinates are equal', () => {
      expect(comparePoints({x: 1, y: 1}, {x: 1, y: 2})).toBeLessThan(0);
      expect(comparePoints({x: 1, y: 2}, {x: 1, y: 1})).toBeGreaterThan(0);
    });

    it('should return 0 for identical points', () => {
      expect(comparePoints({x: 1, y: 2}, {x: 1, y: 2})).toBe(0);
    });
  });

  describe('crossProduct', () => {
    it('should return positive for counter-clockwise turn', () => {
      const result = crossProduct({x: 0, y: 0}, {x: 1, y: 0}, {x: 0, y: 1});
      expect(result).toBeGreaterThan(0);
    });

    it('should return negative for clockwise turn', () => {
      const result = crossProduct({x: 0, y: 0}, {x: 0, y: 1}, {x: 1, y: 0});
      expect(result).toBeLessThan(0);
    });

    it('should return zero for collinear points', () => {
      const result = crossProduct({x: 0, y: 0}, {x: 1, y: 1}, {x: 2, y: 2});
      expect(result).toBe(0);
    });
  });

  describe('computeConvexHull', () => {
    it('should handle empty array', () => {
      expect(computeConvexHull([])).toEqual([]);
    });

    it('should handle single point', () => {
      const points = [{x: 1, y: 1}];
      expect(computeConvexHull(points)).toEqual([{x: 1, y: 1}]);
    });

    it('should handle two points', () => {
      const points = [{x: 1, y: 1}, {x: 2, y: 2}];
      const result = computeConvexHull(points);
      expect(result).toHaveLength(2);
      expect(result).toContainEqual({x: 1, y: 1});
      expect(result).toContainEqual({x: 2, y: 2});
    });

    it('should compute convex hull for simple triangle', () => {
      const points = [
        {x: 0, y: 0},
        {x: 1, y: 0},
        {x: 0.5, y: 1}
      ];
      const result = computeConvexHull(points);
      expect(result).toHaveLength(3);
      expect(result).toContainEqual({x: 0, y: 0});
      expect(result).toContainEqual({x: 1, y: 0});
      expect(result).toContainEqual({x: 0.5, y: 1});
    });

    it('should compute convex hull for square', () => {
      const points = [
        {x: 0, y: 0},
        {x: 1, y: 0},
        {x: 1, y: 1},
        {x: 0, y: 1}
      ];
      const result = computeConvexHull(points);
      expect(result).toHaveLength(4);
      // All points should be in the hull
      points.forEach(point => {
        expect(result).toContainEqual(point);
      });
    });

    it('should exclude interior points', () => {
      const points = [
        {x: 0, y: 0},
        {x: 2, y: 0},
        {x: 2, y: 2},
        {x: 0, y: 2},
        {x: 1, y: 1} // interior point
      ];
      const result = computeConvexHull(points);
      expect(result).toHaveLength(4);
      expect(result).not.toContainEqual({x: 1, y: 1});
    });

    it('should exclude collinear points', () => {
      const points = [
        {x: 0, y: 0},
        {x: 1, y: 0},
        {x: 2, y: 0},
        {x: 0, y: 1},
        {x: 2, y: 1}
      ];
      const result = computeConvexHull(points);
      expect(result).not.toContainEqual({x: 1, y: 0});
      expect(result).toHaveLength(4);
    });

    it('should handle duplicate points', () => {
      const points = [
        {x: 0, y: 0},
        {x: 0, y: 0}, // duplicate
        {x: 1, y: 0},
        {x: 0, y: 1}
      ];
      const result = computeConvexHull(points);
      expect(result).toHaveLength(3);
    });

    it('should handle complex polygon', () => {
      const points = [
        {x: 0, y: 3},
        {x: 1, y: 1},
        {x: 2, y: 2},
        {x: 4, y: 4},
        {x: 0, y: 0},
        {x: 1, y: 2},
        {x: 3, y: 1},
        {x: 3, y: 3}
      ];
      const result = computeConvexHull(points);
      // Should form outer boundary
      expect(result.length).toBeGreaterThan(3);
      expect(result).toContainEqual({x: 0, y: 0});
      expect(result).toContainEqual({x: 4, y: 4});
      expect(result).toContainEqual({x: 0, y: 3});
    });

    it('should throw error for invalid input', () => {
      expect(() => computeConvexHull(null)).toThrow('Points must be an array');
      expect(() => computeConvexHull('not an array')).toThrow('Points must be an array');
    });

    it('should throw error for invalid point structure', () => {
      expect(() => computeConvexHull([{x: 1}])).toThrow('Each point must have numeric x and y properties');
      expect(() => computeConvexHull([{y: 1}])).toThrow('Each point must have numeric x and y properties');
      expect(() => computeConvexHull([{x: 'a', y: 1}])).toThrow('Each point must have numeric x and y properties');
    });

    it('should not mutate input array', () => {
      const points = [{x: 3, y: 1}, {x: 1, y: 2}, {x: 2, y: 0}];
      const originalPoints = JSON.parse(JSON.stringify(points));
      computeConvexHull(points);
      expect(points).toEqual(originalPoints);
    });
  });

  describe('makeHull (legacy API)', () => {
    it('should work the same as computeConvexHull', () => {
      const points = [
        {x: 0, y: 0},
        {x: 2, y: 0},
        {x: 2, y: 2},
        {x: 0, y: 2},
        {x: 1, y: 1} // interior point
      ];
      expect(makeHull(points)).toEqual(computeConvexHull(points));
    });
  });

  describe('makeHullPresorted', () => {
    it('should work with pre-sorted points', () => {
      const points = [
        {x: 0, y: 0},
        {x: 0, y: 2},
        {x: 2, y: 0},
        {x: 2, y: 2}
      ];
      const sortedPoints = [...points].sort(comparePoints);
      const result = makeHullPresorted(sortedPoints);
      expect(result).toHaveLength(4);
    });

    it('should handle single point', () => {
      expect(makeHullPresorted([{x: 1, y: 1}])).toEqual([{x: 1, y: 1}]);
    });

    it('should handle empty array', () => {
      expect(makeHullPresorted([])).toEqual([]);
    });

    it('should throw error for non-array input', () => {
      expect(() => makeHullPresorted(null)).toThrow('Points must be an array');
    });
  });

  describe('edge cases', () => {
    it('should handle all points on horizontal line', () => {
      const points = [
        {x: 0, y: 1},
        {x: 1, y: 1},
        {x: 2, y: 1},
        {x: 3, y: 1}
      ];
      const result = computeConvexHull(points);
      expect(result).toHaveLength(2);
      expect(result).toContainEqual({x: 0, y: 1});
      expect(result).toContainEqual({x: 3, y: 1});
    });

    it('should handle all points on vertical line', () => {
      const points = [
        {x: 1, y: 0},
        {x: 1, y: 1},
        {x: 1, y: 2},
        {x: 1, y: 3}
      ];
      const result = computeConvexHull(points);
      expect(result).toHaveLength(2);
      expect(result).toContainEqual({x: 1, y: 0});
      expect(result).toContainEqual({x: 1, y: 3});
    });

    it('should handle identical points', () => {
      const points = [
        {x: 1, y: 1},
        {x: 1, y: 1},
        {x: 1, y: 1}
      ];
      const result = computeConvexHull(points);
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({x: 1, y: 1});
    });
  });
});