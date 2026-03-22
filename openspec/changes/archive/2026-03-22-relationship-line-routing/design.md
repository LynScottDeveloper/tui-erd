## Context

The current connector routing draws lines without respecting the grid structure. Lines should be able to change direction as needed to find a clear path from the FK field to the PK field.

## Goals / Non-Goals

**Goals:**
- Route connectors through spacing cells only
- Lines can change direction (horizontal/vertical) as needed
- Always stay within spacing cells, never cross table cells
- Find the shortest path through spacing cells

**Non-Goals:**
- Complex path-finding (A*, Dijkstra)
- Avoiding line crossings
- Diagonal lines

## Decisions

### Grid-Based Routing Algorithm

1. **Start Point**: FK field's Y position on the right edge of FK table

2. **End Point**: PK field's Y position on the right edge of PK table

3. **Routing Logic**:
   - If FK and PK are in the same row: draw horizontal line directly
   - If FK and PK are in different rows:
     - Draw horizontal from FK field to spacing column
     - Draw vertical through spacing rows to align with PK field
     - Draw horizontal to PK field

4. **Spacing Cells**: Use the grid's spacing columns and rows for routing. Route through the center of spacing cells.

### Example Routing

```
[TABLE]  [SPACE]  [TABLE]
              |
              v
[TABLE]  [SPACE]  [TABLE]
```

## Risks / Trade-offs

[Risk] Multiple connectors may overlap → Acceptable for v1
[Risk] Lines may cross in spacing cells → Acceptable
