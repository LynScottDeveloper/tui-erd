## 1. New Types for Grid System

- [x] 1.1 Add `CellType` enum (TABLE, SPACING, CHECKPOINT)
- [x] 1.2 Add `Cell` interface with x, y, type, width, height
- [x] 1.3 Add `Grid` interface with cells, checkpoints, tablePositions
- [x] 1.4 Add `Checkpoint` interface with x, y coordinates and neighbors
- [x] 1.5 Add `PathPoint` interface for pathfinding results

## 2. Grid Layout Engine

- [x] 2.1 Add `createGrid(cellsX, cellsY, cellWidth, cellHeight)` function in `LayoutEngine`
- [x] 2.2 Add `placeTablesInCells` function in `LayoutEngine`
- [x] 2.3 Add `calculateCheckpointPositions()` to generate checkpoints at spacing cell centers
- [x] 2.4 Add `buildGridGraph()` to create adjacency list of connected checkpoints
- [x] 2.5 Integrate `GridLayoutEngine` into `src/layout/layout-engine.ts`

## 3. Checkpoint-Based Pathfinding

- [x] 3.1 Add `findPathBFS(start, end, graph)` function using Breadth-First Search
- [x] 3.2 Add `getCheckpointAt(x, y)` helper in `LineRenderer`
- [x] 3.3 Add `getCheckpointForTableEdge(table, side)` function in `LineRenderer`
- [x] 3.4 Refactor `findPathBFS` into a shared utility `src/utils/pathfinding.ts`
- [x] 3.5 Improve BFS to prefer straight-line paths (minimizing turns)

## 4. Line Renderer Refactor

- [x] 4.1 Improve `LineRenderer` with checkpoint-based routing
- [x] 4.2 Modify `drawLine()` to use checkpoint-based routing
- [x] 4.3 Add `drawPath(path: Checkpoint[])` function to draw segments through checkpoints
- [x] 4.4 Add `drawHorizontalSegment(x1, x2, y)` helper
- [x] 4.5 Add `drawVerticalSegment(y1, y2, x)` helper
- [x] 4.6 Ensure `+` character is correctly placed at all path intersections
- [x] 4.7 Remove old `findAvailableVerticalX()` and `drawLShapedConnectorFallback()`
- [x] 4.8 Refine routing to treat checkpoints as areas and apply line offsets to avoid overlap
- [x] 4.9 Optimize grid dimensions to reduce excessive padding and leading white space

## 5. Integration and Testing

- [x] 5.1 Update `ERDRenderer` (`src/renderer/erd-renderer.ts`) to pass `grid` to `LineRenderer`
- [x] 5.2 Update `TableRenderer` and `LayoutEngine` for interleaved grid cells
- [x] 5.3 Update existing `line-renderer.test.ts` and `layout-engine.test.ts`
- [x] 5.4 Add more comprehensive tests for complex schemas

## 6. Cleanup and Verification

- [x] 6.1 Run full test suite to verify all tests pass
- [x] 6.2 Test with `sample/sqlite-schema.sql` to verify visual output
- [x] 6.3 Verify ORDERS→CUSTOMERS line no longer passes through ORDER_ITEMS
- [x] 6.4 Remove deprecated code and old L-shaped connector implementation
