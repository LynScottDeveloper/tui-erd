## 1. New Types for Grid System

- [ ] 1.1 Add `CellType` enum (TABLE, SPACING, CHECKPOINT)
- [ ] 1.2 Add `Cell` interface with x, y, type, width, height
- [ ] 1.3 Add `Grid` interface with cells, checkpoints, tablePositions
- [ ] 1.4 Add `Checkpoint` interface with x, y coordinates
- [ ] 1.5 Add `PathPoint` interface for pathfinding results

## 2. Grid Layout Engine

- [ ] 2.1 Add `createGrid(cellsX, cellsY, cellWidth, cellHeight)` function
- [ ] 2.2 Add `placeTableInCell(table, cellX, cellY)` function
- [ ] 2.3 Add `calculateCheckpointPositions()` to generate checkpoints at spacing cell centers
- [ ] 2.4 Add `buildGridGraph()` to create adjacency list of connected checkpoints
- [ ] 2.5 Modify `LayoutEngine.layout()` to use new grid system with interleaved table/spacing cells

## 3. Checkpoint-Based Pathfinding

- [ ] 3.1 Add `findPathBFS(start, end, graph)` function using Breadth-First Search
- [ ] 3.2 Add `getCheckpointAt(x, y)` helper
- [ ] 3.3 Add `getNearestCheckpointToTableEdge(table, side)` function
- [ ] 3.4 Add `findCheckpointPath(sourceCheckpoint, targetCheckpoint)` function
- [ ] 3.5 Add cost calculation with straight-line preference

## 4. Line Renderer Refactor

- [ ] 4.1 Add `CheckpointRenderer` class
- [ ] 4.2 Modify `drawLine()` to use checkpoint-based routing
- [ ] 4.3 Add `drawPath(path: PathPoint[])` function to draw segments through checkpoints
- [ ] 4.4 Add `drawHorizontalLine(x1, x2, y)` helper
- [ ] 4.5 Add `drawVerticalLine(x, y1, y2)` helper
- [ ] 4.6 Add `drawCorner(x, y)` for checkpoint junctions
- [ ] 4.7 Remove old `findAvailableVerticalX()` and `drawLShapedConnector()`

## 5. Integration and Testing

- [ ] 5.1 Update `ERDRenderer` to work with new grid coordinates
- [ ] 5.2 Update `TableRenderer` alignment for grid cells
- [ ] 5.3 Update existing `line-renderer.test.ts` tests for new API
- [ ] 5.4 Add tests for `grid-layout` spec scenarios
- [ ] 5.5 Add tests for `checkpoint-routing` spec scenarios
- [ ] 5.6 Add tests for `pathfinding-algorithm` spec scenarios

## 6. Cleanup and Verification

- [ ] 6.1 Run full test suite to verify all tests pass
- [ ] 6.2 Test with sqlite-schema.sql sample to verify visual output
- [ ] 6.3 Verify ORDERS→CUSTOMERS line no longer passes through ORDER_ITEMS
- [ ] 6.4 Remove deprecated code and old L-shaped connector implementation
