## Why

Currently, the ERD diagram has horizontal padding that reduces the usable width. Users want the diagram to utilize the full terminal width (default 0-80 columns) without unnecessary padding. Additionally, users want a compact layout option that reduces spacing between tables for better space efficiency.

## What Changes

- Remove horizontal padding from the diagram - diagram should start from left edge (column 0) and end at maxWidth (default 80)
- Modify `--layout` option to accept two values:
  - `spaced` (default): Full width [0..maxWidth] with no horizontal padding
  - `compact`: Reduced spacing cells between tables (smaller cells), without overlapping, with horizontal padding added only if there's room after placing tables
- Update CLI help to document the new layout values

## Capabilities

### New Capabilities
- `layout-mode`: Define the layout mode behavior (spaced vs compact)

### Modified Capabilities
- `cli-options`: Update `--layout` option to accept `spaced` (default) and `compact` values instead of just `auto`

## Impact

- `src/cli/parser.ts` - Update --layout option definition
- `src/layout/layout-engine.ts` - Implement spaced/compact layout modes
- `src/utils/help.ts` - Update help text
- `src/config/index.ts` - May need to update Config interface
