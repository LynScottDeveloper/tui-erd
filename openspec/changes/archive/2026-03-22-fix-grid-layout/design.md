## Context

The ERD generator currently positions tables in a simple grid but draws relationship lines without respecting any grid structure. Lines connect directly between tables, often overlapping borders and creating visual clutter.

## Goals / Non-Goals

**Goals:**
- Tables arranged in a proper grid with alternating table/spacing cells
- Relationship lines route exclusively through spacing cells
- Orthogonal (horizontal + vertical) routing only
- Lines centered within spacing cells, not hugging edges
- Deterministic, predictable layout

**Non-Goals:**
- Force-directed or automatic graph layout algorithms
- Diagonal lines
- Complex multi-path routing optimization

## Decisions

### Grid Structure

The layout uses a matrix where:
- `row % 2 == 0 && col % 2 == 0` → TABLE cell
- Otherwise → SPACING cell (routing corridor)

Example for 2×2 tables:
```
[T] [ ] [T]
[ ] [ ] [ ]
[T] [ ] [T]
[ ] [ ] [ ]
```

### Cell Dimensions

- **Table cells**: Size to fit the largest table (width/height)
- **Spacing columns**: 8 characters wide (for horizontal routing)
- **Spacing rows**: 3 characters tall (for vertical routing)

### Routing Algorithm

For FK→PK connection:
1. Determine source table (FK side) and target table (PK side)
2. Calculate routing points:
   - Exit point: right edge of source table, at FK field Y
   - Entry point: right edge of target table, at PK field Y
3. Route path:
   - Horizontal from exit point to spacing column center
   - Vertical through spacing row(s) to align with PK field
   - Horizontal to entry point
4. Draw line with arrow pointing toward PK

### Connection to PK

The arrow always points toward the PK field, meaning:
- If PK is to the right: use `>`
- If PK is to the left: use `<`

## Risks / Trade-offs

[Risk] Tables may not fill all space evenly → Mitigation: Use proportional sizing within grid constraints
[Risk] Complex schemas may have crossing lines → Acceptable: Lines may cross in spacing cells if unavoidable
[Risk] Max width constraint may compress spacing → Mitigation: Spacing has minimum width of 4 chars
