## Why

Relationship lines currently connect tables without properly using the grid spacing columns for routing. Lines often extend too far horizontally before turning, creating messy diagrams. By routing lines through the center of spacing columns with proper padding, diagrams will be cleaner and more readable.

## What Changes

- Relationship lines start from the side of the FK table at the FK field's Y position
- Lines route through the center of the nearest spacing column
- Vertical segments travel through the center of spacing rows
- Add horizontal padding (minimum 4 characters) when grid has 2 columns or fewer
- Lines terminate at the target PK field's Y position on the opposite side

## Capabilities

### New Capabilities
- `orthogonal-connector-routing`: Connector lines that route through grid spacing cells with centered positioning

### Modified Capabilities
- `grid-layout`: Already defines spacing cells; routing will now utilize them properly

## Impact

- `src/renderer/erd-renderer.js`: Modify `drawConnector` to route through spacing cells
- `src/layout/layout-engine.js`: Already provides grid metadata for spacing cell positions
