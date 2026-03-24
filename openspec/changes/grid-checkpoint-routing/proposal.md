## Why

The current relationship line routing in the TUI-ERD library routes lines directly between tables using an L-shaped connector algorithm. This approach often causes lines to pass through intermediate tables (like the ORDERS→CUSTOMERS line passing through ORDER_ITEMS and PRODUCTS), creating visual clutter and confusion. A grid-based checkpoint system would ensure lines always travel through spacing cells, creating cleaner, more predictable diagrams.

## What Changes

- **New Grid System**: Replace the current table-cell-only layout with a grid that interleaves table cells (T) with spacing cells (S), using checkpoints (O) at cell intersections for line routing
- **Checkpoint-Based Routing**: All relationship lines will route through checkpoint cells rather than directly between tables, following a path like [origin → checkpoint → checkpoint → ... → target]
- **Layout Engine Refactor**: The layout engine will position tables in table cells while ensuring spacing cells remain clear for line routing
- **Line Renderer Refactor**: The line renderer will use A* or similar pathfinding to route lines through checkpoint cells, avoiding table cells when possible

## Capabilities

### New Capabilities

- `grid-layout`: A grid-based layout system with table cells and spacing cells in a checkerboard pattern
- `checkpoint-routing`: Line routing that follows checkpoint cells at spacing cell intersections
- `pathfinding-algorithm`: A* or similar pathfinding to compute optimal routes through checkpoints

### Modified Capabilities

- (none - this is a new capability set)

## Impact

- **Layout Engine** (`src/layout/layout-engine.ts`): Complete redesign for grid-based positioning
- **Line Renderer** (`src/renderer/line-renderer.ts`): Replace L-shaped connector with checkpoint-based pathfinding
- **ERD Renderer** (`src/renderer/erd-renderer.ts`): May need adjustments for new coordinate system
- **Table Renderer** (`src/renderer/table-renderer.ts`): Minor adjustments for grid alignment
- **Types** (`src/types/index.ts`): New types for grid, checkpoint, and path representations
