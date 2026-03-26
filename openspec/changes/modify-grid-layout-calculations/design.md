## Context

The current grid system arranges tables in alternating rows/columns of tables and spacing. Each table cell has fixed dimensions, and spacing cells have their own fixed size. This causes:
- Tables may overlap with adjacent spacing rows vertically
- Content isn't centered within cells
- Columns don't adapt to table content width
- Spaced layout doesn't properly fill horizontal space

## Goals / Non-Goals

**Goals:**
- Calculate row heights based on tallest table in row + vertical padding
- Calculate column widths based on widest table in column + horizontal padding
- Center tables vertically and horizontally within their cells
- Maintain minimum clearance between tables and spacing rows/columns
- Support PK/FK lines extending into spacing columns to touch tables
- Handle spaced layout mode boundaries (first col at 0, last at max-width)
- Add compact mode padding around the diagram

**Non-Goals:**
- Not changing the table ASCII rendering itself
- Not adding new relationship line routing algorithms beyond PK/FK touch behavior

## Decisions

### 1. Cell-centered table placement
Tables will be rendered at an offset within their cell to achieve horizontal and vertical centering.

**Decision**: Calculate offset as `(cellWidth - tableWidth) / 2` horizontally and `(cellHeight - tableHeight) / 2` vertically.

### 2. Row height calculation
Each row's height = tallest table height + vertical padding (2 lines).

**Decision**: Iterate through all table cells in the row, find max table height, add padding.

### 3. Column width calculation
Each column's width = widest table width + horizontal padding (2 chars).

**Decision**: Iterate through all table cells in the column, find max table width, add padding.

### 4. Spacing row minimum clearance
Spacing rows can shrink but must maintain 1-line minimum clearance from tables above/below.

**Decision**: If row height would cause overlap, expand spacing row to maintain clearance.

### 5. Spacing column minimum clearance
Spacing columns can shrink but must maintain 1-char minimum clearance from tables left/right. Exception: PK/FK lines can extend through spacing to touch tables.

**Decision**: Use existing line routing logic to allow PK/FK lines to touch; regular content maintains clearance.

### 6. Spaced layout boundary handling
First column tables start at x=0, last column tables end at x=maxWidth.

**Decision**: Calculate left boundary as 0, right boundary as maxWidth. Spacing columns spread to fill gap between boundaries and table extents.

### 7. Compact mode padding
Add left/right padding (2 chars each side) around the diagram in compact mode.

**Decision**: Apply padding during final render, not during layout calculation.

## Risks / Trade-offs

- **[Risk]** Large diagrams may exceed terminal width → **[Mitigation]** Respect max-width setting, allow horizontal scroll
- **[Risk]** Performance impact with many tables → **[Mitigation]** Cache row/column calculations, only recalculate on data change
- **[Risk]** Breaking change for existing layouts → **[Mitigation]** This is a feature enhancement, existing diagrams will improve visually