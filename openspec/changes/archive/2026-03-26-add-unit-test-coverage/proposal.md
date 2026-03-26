## Why

The tui-erd project lacks dedicated unit tests for its core classes and functions. While integration tests exist in the `tests/` folder, individual classes like LayoutEngine, ERDRenderer, SqlParser, and utility functions lack unit tests with 80% code coverage target. This leaves critical logic untested and makes refactoring risky.

## What Changes

- Create unit test files for all major classes and functions in `/cli`, `/config`, `/layout`, `/parser`, `/renderer`, and `/utils` folders
- Achieve 80% code coverage across all source files
- Organize tests to mirror source file structure (e.g., `tests/cli/`, `tests/config/`, etc.)

## Capabilities

### New Capabilities
- `unit-test-cli`: Unit tests for CLI modules (parser.ts, index.ts, actions)
- `unit-test-config`: Unit tests for config module (config/index.ts)
- `unit-test-layout`: Unit tests for layout engine (layout-engine.ts)
- `unit-test-parser`: Unit tests for parser modules (base-parser.ts, sql-parser.ts, factory.ts, adapters)
- `unit-test-renderer`: Unit tests for renderer modules (erd-renderer.ts, line-renderer.ts, table-renderer.ts)
- `unit-test-utils`: Unit tests for utility modules (pathfinding.ts, boolean-parser.ts, help.ts)

### Modified Capabilities
- (None - this is a new testing capability)

## Impact

- New test files added to project
- Jest configuration updated if needed for coverage thresholds
- Test infrastructure remains unchanged (continuing to use Jest)