## Context

Current `LineRenderer` draws simple horizontal/vertical lines with basic arrows. It doesn't distinguish between relationship types and doesn't avoid line overlaps.

## Goals / Non-Goals

**Goals:**
- Support three relationship cardinalities: one-to-many, many-to-one, many-to-many
- Use crow's foot notation for "many" sides, single line for "one" sides
- Route lines to avoid overlapping other lines
- Never draw lines over table cells

**Non-Goals:**
- Complex multi-path routing algorithms
- Real-time collision detection during drawing
- Diagonal lines

## Decisions

### Relationship Notation

```
One-to-Many (FK on "many" side):   <------
Many-to-One (FK on "many" side):   *------>
Many-to-Many:                       *------*
```

### Routing Algorithm

1. **Start**: Begin at FK field Y position on table edge
2. **Move sideways**: Extend horizontally to spacing column
3. **Decide path**: At spacing column center, determine vertical route to PK Y
4. **Route**: Draw vertical segment through spacing cells to align with PK
5. **Terminate**: Draw horizontal to PK table, ending with appropriate notation

### Path Finding (Simple)

- Track occupied line segments
- If direct path blocked, offset vertically within spacing column
- Prefer routes that don't intersect other lines

### Line Drawing Order

- Draw lines in order of table index
- Later lines can offset to avoid earlier lines
- Use spacing column center as primary routing lane

## Risks / Trade-offs

[Risk] Lines may still overlap in dense diagrams → Acceptable for v1
[Risk] Simple path finding may not find optimal route → Acceptable trade-off
