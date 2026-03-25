## Context

The current checkpoint routing system creates checkpoints at the center of each spacing cell in the grid. However, there are issues:

1. In spaced mode, tables are positioned manually (not using grid cells), but checkpoints still use the old grid-based positioning
2. Checkpoint neighbors may not be correctly connected due to the mismatch between table positions and checkpoint grid
3. Pathfinding may take circuitous routes because checkpoints aren't aligned with table edges where FK/PK connections should enter/exit

## Goals / Non-Goals

**Goals:**
- Fix checkpoint grid construction to align with actual table positions in both spaced and compact modes
- Ensure relationship lines take predictable L-shaped routes (horizontal then vertical, or vice versa)
- Verify checkpoint neighbor connections are correct
- Make pathfinding prefer the most direct route with minimal turns

**Non-Goals:**
- Changing the fundamental checkpoint/grid architecture
- Adding new line routing algorithms

## Decisions

1. **Checkpoint Grid Rebuild:**
   - Rebuild checkpoint grid after table positions are finalized in placeTablesInCells
   - Ensure checkpoints are created at proper grid cell positions (even indices: 0, 2, 4, ...)
   - Connect neighbor relationships correctly based on grid adjacency

2. **Spaced Mode Fix:**
   - The issue is that spaced mode calculates table positions manually but still uses the old grid
   - Need to either:
     a. Rebuild grid after table placement, OR
     b. Ensure grid spacing matches the actual table positions
   - Option (a) is cleaner - rebuild grid after table positions are set

3. **Pathfinding Priority:**
   - Current BFS prefers fewer turns but may not find most direct route
   - Modify to prefer: 1) fewer turns, 2) shorter path length
   - Add distance heuristic to prioritize direct routes

## Risks / Trade-offs

- Rebuilding grid may affect performance for large diagrams (mitigation: grid size is small)
- Pathfinding changes might produce visibly different routes for some relationships
