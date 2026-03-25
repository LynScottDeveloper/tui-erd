## Specification

### Overview

Implement a consistent grid system where all spacing cells have uniform width and height, ensuring absolute alignment between debug markers (`+` corner markers and `@` checkpoint markers).

### API Changes

#### LayoutOptions

```typescript
interface LayoutOptions {
  maxWidth?: number;        // Existing
  spacingWidth?: number;    // Existing - used for uniform spacing
  spacingHeight?: number;   // Existing - used for uniform spacing
  layout?: 'spaced' | 'compact';  // Existing
  random?: boolean;         // Existing
}
```

#### Grid (Output)

```typescript
interface Grid {
  cells: Cell[][];
  checkpoints: Checkpoint[];
  tablePositions: Map<string, { cellX: number; cellY: number; x: number; y: number }>;
  cellWidth: number;        // Width of table cells
  cellHeight: number;       // Height of table cells
  spacingWidth: number;    // Uniform width for ALL spacing columns
  spacingHeight: number;   // Uniform height for ALL spacing rows
  totalWidth: number;
  totalHeight: number;
}
```

### Behavior Changes

1. **Uniform Spacing Width**: All horizontal spacing cells use the same width value (`spacingWidth` from options, default 10)
2. **Uniform Spacing Height**: All vertical spacing cells use the same height value (`spacingHeight` from options, default 4)
3. **No Normalization**: Skip the `normalizeSpacingCellWidths` function in spaced mode to preserve uniform cell dimensions
4. **Cell Corner Alignment**: All cell corners (grid intersections) are perfectly aligned - the grid forms a regular lattice
5. **Table Centering**: Tables are centered within their table cells (even-numbered grid rows) using offset: `cell.x + floor((cell.width - tableWidth) / 2)`
6. **Checkpoint Centering**: Checkpoints are centered in spacing cells at: `cell.x + floor(cell.width / 2)`, `cell.y + floor(cell.height / 2)`

### Implementation Details

#### Files Modified

- `src/layout/layout-engine.ts`

#### Key Changes

1. **Remove normalization call** (line 88-90):
   ```typescript
   // OLD: if (this.layoutType === 'spaced') {
   //        this.normalizeSpacingCellWidths(tables, tableWidths, grid);
   //      }
   
   // NEW: Skip this call to preserve uniform spacing cells
   ```

2. **Default spacing values** (lines 14-15):
   - `spacingWidth`: 10 characters (existing default)
   - `spacingHeight`: 4 rows (existing default)

3. **Grid creation** (createGrid method):
   - Grid columns = cols * 2 - 1 (table|spacing|table|spacing|table for 3 tables = 5 columns)
   - Grid rows = rows * 2 - 1 (table row, spacing row, table row for 2 table rows = 3 rows)
   - Even columns (0, 2, 4...): table cells
   - Odd columns (1, 3, 5...): spacing cells
   - Even rows (0, 2...): table cells
   - Odd rows (1, 3...): spacing cells
   - All spacing columns get `spacingWidth` 
   - All spacing rows get `spacingHeight`
   - All table cells have same dimensions (`cellWidth`, `cellHeight`)
   - Cell corners always align (regular grid lattice)
   - Tables centered in table cells (even rows)
   - Checkpoints centered in spacing cells

### Grid Structure

```
Grid cell layout (odd/even indices):

     col0      col1      col2      col3     col4
  +--------+----------+----------+--------+--------+
  |  table | spacing  |  table   | spacing| table  |  <- row 0 (table row)
  |  cell  |   cell   |   cell   |  cell  |  cell  |
  +--------+----------+----------+--------+--------+
  |spacing | spacing  | spacing  | spacing| spacing|  <- row 1 (spacing row)
  |  cell  |   cell   |   cell   |  cell  |  cell  |
  +--------+----------+----------+--------+--------+
  |  table | spacing  |  table   | spacing| table  |  <- row 2 (table row)
  |  cell  |   cell   |   cell   |  cell  |  cell  |
  +--------+----------+----------+--------+--------+

Key:
- Corner markers (+) appear at all cell intersections (every cell corner)
- Checkpoint markers (@) appear at spacing cell centers (row 1, and row 1 in other spacing rows)
- Tables are centered inside table cells (row 0, row 2, etc.)
- All spacing cells have uniform width and height
```

### Test Scenarios

1. **Cell Corner Alignment**: All `+` markers form a regular grid - horizontal and vertical lines through corners are perfectly straight
2. **Checkpoint Alignment**: All `@` markers are perfectly centered in their spacing cells and vertically aligned across columns
3. **Table Centering**: Tables are horizontally and vertically centered within their table cells
4. **Multiple Tables**: Multiple tables render with consistent spacing between all tables
5. **Debug Markers**: Debug markers (`+` at corners, `@` at checkpoints) form a regular grid pattern
6. **Layout Modes**: Both spaced and compact layouts maintain consistent cells

### Debug Marker Behavior

- `+` corner markers appear at spacing cell corners (grid intersections)
- `@` checkpoint markers appear at spacing cell centers
- Only visible when `--debug` flag is used AND `NODE_ENV=development`
- Flag remains hidden in production mode