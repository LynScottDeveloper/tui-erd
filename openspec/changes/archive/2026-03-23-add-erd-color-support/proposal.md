## Why

The ERD renderer already supports basic color output via the `--color` flag, but it doesn't differentiate between column types. Adding specific colors for primary keys (PK) and foreign keys (FK) will improve readability by visually distinguishing these important fields. Additionally, adding vertical padding around the diagram will improve visual separation when the ERD is displayed in the terminal.

## What Changes

1. **Add color support for PK fields**: Primary key columns will be rendered in light green when color is enabled
2. **Add color support for FK fields**: Foreign key columns will be rendered in light blue when color is enabled
3. **Add vertical padding**: Add two empty lines before and after the ERD diagram output

## Capabilities

### New Capabilities

- `erd-column-colors`: Color-code PK and FK columns in the ERD output for improved readability

### Modified Capabilities

- None - this is a new enhancement to existing functionality

## Impact

- `src/renderer/table-renderer.js` - Add color logic for PK/FK column rendering
- `src/renderer/erd-renderer.js` - Add padding before/after the diagram output
- No breaking changes to CLI interface