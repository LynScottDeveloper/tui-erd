import { Checkpoint } from '../types';

export interface PathResult {
  path: Checkpoint[];
  turns: number;
  length: number;
}

/**
 * Finds the optimal path between two checkpoints using Breadth-First Search (BFS).
 * The algorithm optimizes for the fewest "turns" (direction changes) first,
 * and then for the shortest total length. This results in cleaner, more 
 * "orthogonal" relationship lines in the final diagram.
 * 
 * @param start Starting checkpoint
 * @param end Ending checkpoint
 * @returns Array of checkpoints representing the best path, or empty if no path exists
 */
export function findPathBFS(start: Checkpoint, end: Checkpoint): Checkpoint[] {
  const queue: { current: Checkpoint; path: Checkpoint[]; lastDir: { dx: number; dy: number } | null; turns: number }[] = [];
  const visited = new Map<string, number>(); // Map<gridKey, minTurnsAtThisNode>

  queue.push({ current: start, path: [start], lastDir: null, turns: 0 });
  visited.set(`${start.gridX},${start.gridY}`, 0);

  let bestPath: Checkpoint[] = [];
  let minTurns = Infinity;
  let minLength = Infinity;

  while (queue.length > 0) {
    const { current, path, lastDir, turns } = queue.shift()!;

    if (current === end) {
      if (turns < minTurns || (turns === minTurns && path.length < minLength)) {
        minTurns = turns;
        minLength = path.length;
        bestPath = path;
      }
      continue;
    }

    if (turns > minTurns) continue;

    for (const neighbor of current.neighbors) {
      const dx = neighbor.gridX - current.gridX;
      const dy = neighbor.gridY - current.gridY;
      const currentDir = { dx, dy };
      
      const isTurn = lastDir !== null && (lastDir.dx !== currentDir.dx || lastDir.dy !== currentDir.dy);
      const newTurns = isTurn ? turns + 1 : turns;

      const key = `${neighbor.gridX},${neighbor.gridY}`;
      const prevMinTurns = visited.get(key);

      if (prevMinTurns === undefined || newTurns <= prevMinTurns) {
        visited.set(key, newTurns);
        queue.push({
          current: neighbor,
          path: [...path, neighbor],
          lastDir: currentDir,
          turns: newTurns,
        });
      }
    }
    
    // Sort queue to prefer paths with fewer turns and then shorter length (simple heuristic for BFS)
    queue.sort((a, b) => a.turns - b.turns || a.path.length - b.path.length);
  }

  return bestPath;
}
