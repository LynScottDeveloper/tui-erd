import { findPathBFS } from '../../src/utils/pathfinding';
import { Checkpoint } from '../../src/types';

describe('pathfinding', () => {
  const createCheckpoint = (x: number, y: number): Checkpoint => ({
    x: x * 10,
    y: y * 10,
    width: 5,
    height: 5,
    gridX: x,
    gridY: y,
    neighbors: [],
  });

  describe('findPathBFS', () => {
    it('should find direct path', () => {
      const c1 = createCheckpoint(0, 0);
      const c2 = createCheckpoint(1, 0);
      const c3 = createCheckpoint(2, 0);
      
      c1.neighbors = [c2];
      c2.neighbors = [c1, c3];
      c3.neighbors = [c2];
      
      const path = findPathBFS(c1, c3);
      expect(path).toHaveLength(3);
      expect(path[0]).toBe(c1);
      expect(path[1]).toBe(c2);
      expect(path[2]).toBe(c3);
    });

    it('should find path with turns', () => {
      // (0,0) - (1,0) - (1,1)
      const c1 = createCheckpoint(0, 0);
      const c2 = createCheckpoint(1, 0);
      const c3 = createCheckpoint(1, 1);
      
      c1.neighbors = [c2];
      c2.neighbors = [c1, c3];
      c3.neighbors = [c2];
      
      const path = findPathBFS(c1, c3);
      expect(path).toHaveLength(3);
      expect(path[2]).toBe(c3);
    });

    it('should return empty path when no path exists', () => {
      const c1 = createCheckpoint(0, 0);
      const c2 = createCheckpoint(5, 5);
      
      const path = findPathBFS(c1, c2);
      expect(path).toHaveLength(0);
    });
  });
});
