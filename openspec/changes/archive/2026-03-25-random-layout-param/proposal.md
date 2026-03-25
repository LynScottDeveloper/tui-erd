## Why

Currently, the ERD renderer tests multiple random layouts to find the best fit with minimal line overlapping. This is useful for complex diagrams but adds unnecessary computation time for simpler cases where the original table order is preferred. Users need a way to disable randomization and render tables in the original SQL file order.

## What Changes

- Add new CLI flag `--random` / `-r` (boolean, default: true)
- When `--random` is true (default): current behavior - tests random layouts and selects best
- When `--random` is false: render tables in original order from SQL file
- Update `--help` output to show this new option

## Capabilities

### New Capabilities
(None - this is a CLI option modification)

### Modified Capabilities
(None - no spec-level behavior changes, implementation detail)

## Impact

- CLI argument parsing (likely in CLI entry point or argument handling module)
- Layout algorithm selection logic
- Help text generation
