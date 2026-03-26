## Why

The current grid layout system uses fixed row heights and column widths, which causes visual issues: tables may overlap with spacing rows, content isn't centered within cells, and columns don't adapt to their content. This makes the ERD output look cramped and unprofessional, especially with varying table sizes.

## What Changes

- **Modified**: Row height calculation - rows now sized to fit the tallest table plus padding, centered vertically in cell
- **Modified**: Column width calculation - columns sized to fit the widest table plus padding
- **Modified**: Spacing row behavior - can shrink but maintain minimum clearance from tables
- **Modified**: Spacing column behavior - can shrink but maintain minimum clearance from tables (except PK/FK lines)
- **Modified**: Spaced layout mode - first column tables at position 0, last column ends at max-width, spacing columns spread to fill space
- **Modified**: Compact layout mode - add left/right padding around the diagram

## Capabilities

### New Capabilities
- `grid-cell-alignment`: Defines how tables are positioned within grid cells (horizontal/vertical centering)
- `grid-row-sizing`: Defines how row heights are calculated based on table content
- `grid-column-sizing`: Defines how column widths are calculated based on table content

### Modified Capabilities
- `grid-layout`: Update requirements for spacing column behavior, spaced mode boundaries, and compact mode padding

## Impact

- `src/renderer/grid.ts` - Grid layout calculation logic
- `src/renderer/table.ts` - Table rendering within grid cells
- `src/renderer/spacing.ts` - Spacing row/column handling
- CLI options for `--layout` mode behavior