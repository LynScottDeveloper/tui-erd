## Why

The checkpoint-based routing system for relationship lines is taking random/unpredictable paths to reach target tables. The checkpoint positions don't align properly with table positions in both spaced and compact layout modes, causing lines to take circuitous routes or not follow logical grid-based paths.

## What Changes

- Fix checkpoint positioning so they align with the grid cells adjacent to tables
- Ensure relationship lines follow predictable L-shaped or direct paths based on table positions
- Verify checkpoint placement works correctly in both `spaced` and `compact` layout modes
- Fix the pathfinding to prefer the most direct route through the grid

## Capabilities

### New Capabilities
(None - bug fix)

### Modified Capabilities
- `checkpoint-routing`: Fix checkpoint positioning and pathfinding logic to use predictable, direct routes
- `grid-layout`: Ensure checkpoint cells are properly positioned relative to table cells in both layout modes

## Impact

- `src/layout/layout-engine.ts` - Checkpoint cell creation and positioning
- `src/utils/pathfinding.ts` - BFS pathfinding logic for finding routes through checkpoints
- Relationship line rendering in general
