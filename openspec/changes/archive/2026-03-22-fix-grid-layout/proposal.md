## Why

The current ERD layout has poor routing - relationship lines directly overlap table borders and don't follow a consistent grid structure. This makes diagrams messy and hard to read, especially with complex schemas. A grid-based layout with dedicated spacing cells will provide cleaner, more predictable routing.

## What Changes

- **New Grid Layout Engine**: Replace current ad-hoc positioning with a structured grid that alternates between table cells and spacing cells
- **Orthogonal Routing**: All relationship lines must use only horizontal + vertical segments, traveling through spacing cells
- **Centered Connections**: Lines in spacing rows/columns are centered, not hugging edges
- **Consistent Spacing**: Fixed-width spacing columns and rows act as routing corridors

## Capabilities

### New Capabilities
- `grid-layout`: Grid-based table positioning with alternating table/spacing cells
- `orthogonal-routing`: Deterministic orthogonal line routing through spacing cells

### Modified Capabilities
- (none)

## Impact

- `src/layout/layout-engine.js`: Complete rewrite with grid-based positioning
- `src/renderer/erd-renderer.js`: Update connector drawing to use spacing cells for routing. Check and update imported files
