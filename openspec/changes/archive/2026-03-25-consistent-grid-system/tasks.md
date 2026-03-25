# Tasks: consistent-grid-system

## Implementation

- [x] 1.1 Remove normalization call in layout method (lines 88-90 in layout-engine.ts)
- [x] 1.2 Skip normalizeSpacingCellWidths to preserve uniform spacing cells

## Grid Structure Fixes

- [x] 2.1 Fix row logic: isSpacingRow = gy % 2 === 1 (odd rows are spacing rows)
- [x] 2.2 Fix table cell logic: isTableCell = gx % 2 === 0 && gy % 2 === 0 (even col, even row)
- [x] 2.3 Fix grid column formula: cols * 2 - 1 (not cols * 2 + 1)
- [x] 2.3a Fix cols calculation: use numTables for <=3 tables (not sqrt)
- [x] 2.4 Fix grid row formula: rows * 2 - 1 (not rows * 2)
- [x] 2.5 Pass cols to placeTablesInCells to fix reverse calculation
- [x] 2.6 Fix table positioning: center tables in cells for both spaced and compact modes
- [x] 2.7 Fix renderer table cell detection: update isTableCell pattern to match new grid
- [x] 2.8 Fix renderer adjacent table cell detection: update pattern to match new grid

## Verification

- [x] 3.1 Verify uniform spacing in createGrid method (lines 125-193)
- [x] 3.2 Verify all spacing columns use spacingWidth
- [x] 3.3 Verify all spacing rows use spacingHeight

## Checkpoints

- [x] 4.1 Verify checkpoint calculation (lines 309-317)
- [x] 4.2 Verify checkpoints centered at cell.x + floor(cell.width/2), cell.y + floor(cell.height/2)

## Testing

- [x] 5.1 Test with multiple tables - consistent horizontal spacing
- [x] 5.2 Test with multiple tables - consistent vertical spacing
- [x] 5.3 Test debug markers form regular grid pattern
- [x] 5.4 Test tables are centered in their cells
- [x] 5.5 Test both spaced and compact layout modes
- [x] 5.6 Verify grid structure matches spec: table row (even), spacing row (odd)

## Debug Markers

- [x] 6.1 Verify '+' markers at cell corners with --debug and NODE_ENV=development
- [x] 6.2 Verify '@' markers at spacing cell centers
- [x] 6.3 Verify markers vertically aligned across columns