## Why

Users need a quick way to see schema statistics without having to manually count tables and relationships. Adding a stats flag provides instant visibility into schema metadata including table count, relationship count, database type, and additional information like indexes.

## What Changes

- Add new CLI flag `--stats` or `-s` (boolean, default: off)
- When enabled, display a formatted stats table below the ERD diagram
- Stats include: table count, relationship count, database type, indexes, and other relevant metadata
- Format stats as a clean table/grid with labels and values

## Capabilities

### New Capabilities

- `schema-stats-display`: Display schema statistics below the ERD diagram when --stats flag is provided

### Modified Capabilities

- None

## Impact

- `src/index.js` - Add --stats/-s CLI option
- `src/renderer/erd-renderer.js` or new renderer - Add stats table generation
- No breaking changes to existing behavior