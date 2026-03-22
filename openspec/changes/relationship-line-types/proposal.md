## Why

The current line renderer draws simple connectors without considering relationship cardinality (one-to-many, many-to-one, many-to-many). Lines should visually indicate the relationship type with appropriate arrow/crow's foot notation, and routing should avoid overlapping other lines and tables.

## What Changes

- **BREAKING**: Redesign line rendering to support three relationship types:
  - Many-to-Many: `*-------*` (diamond on both ends)
  - One-to-Many: `<------*` (crow's foot on many side, arrow on one side)
  - Many-to-One: `*------>` (arrow on many side, crow's foot on one side)
- Lines route sideways first, then near spacing column center decide the path
- Lines avoid overlapping other lines (path finding)
- Lines never draw over table cells

## Capabilities

### New Capabilities
- `relationship-cardinality`: Support for one-to-many, many-to-one, many-to-many relationship notation
- `line-pathfinding`: Route lines to avoid overlaps and table collisions

### Modified Capabilities
- `line-renderer`: Extended to support path finding and cardinality notation

## Impact

- `src/renderer/line-renderer.js`: Complete redesign with path finding and relationship types
