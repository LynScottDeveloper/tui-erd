## Context

The current grid system creates cells with varying widths based on the actual gap between tables in each row. This causes:
- Inconsistent spacing column widths (column 1 might be 20 chars, column 2 might be 30 chars)
- Checkpoint positions not aligned vertically
- Debug corner markers (`+`) at inconsistent intervals

The goal is to have a uniform grid like the example:
```
+             +             +             +
   +-------+       +-------+       +-------+
   |       |   @   |       |   @   |       |
   +-------+       +-------+       +-------+
+             +             +             +
       @             @             @
```

## Goals / Non-Goals

**Goals:**
- All horizontal spacing cells have the same width
- All vertical spacing cells have the same height
- Checkpoints are centered in uniformly-sized cells
- Debug markers (`+` and `@`) form consistent grid pattern

**Non-Goals:**
- Change table positioning algorithm
- Modify how tables are rendered
- Affect relationship line routing

## Decisions

1. **Uniform spacing width**: Use a fixed spacing width (e.g., 10 chars) for all spacing columns
   - Rationale: Simple and predictable, matches the example
   - Alternative: Calculate minimum needed per row - rejected as it defeats consistency

2. **Uniform spacing height**: Use a fixed spacing height (e.g., 2 rows) for all spacing rows
   - Rationale: Provides consistent vertical gaps between table rows

3. **Remove variable-width logic**: Skip the `normalizeSpacingCellWidths` function for spaced mode
   - Rationale: It was trying to make columns different widths based on gaps - we want uniform

4. **Checkpoint calculation**: Use cell center (x + width/2, y + height/2) for all checkpoints
   - Rationale: With uniform cells, all checkpoints will be properly aligned

## Risks / Trade-offs

- **Risk**: Tables might overlap if spacing is too small for wide tables
  - **Mitigation**: Use a reasonable default (10 chars) that accommodates most tables
- **Risk**: Compact layout might change appearance
  - **Mitigation**: Compact layout already uses uniform cells; this mainly affects spaced mode
- **Trade-off**: Less space-efficient than variable-width spacing, but more consistent and predictable