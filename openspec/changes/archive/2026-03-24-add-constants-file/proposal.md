## Why

The application currently has hardcoded values for metadata (name, version, author, description) and default configuration values scattered across multiple files (src/index.ts and src/config/index.ts). This makes it difficult to maintain consistency and update these values in one place.

## What Changes

- Create a new `src/constants.ts` file containing app metadata constants (name, version, author, description)
- Move default configuration values from `src/config/index.ts` into a dedicated constants file where appropriate
- Update all references in the codebase to use these centralized constants

## Capabilities

### New Capabilities

- `constants-file`: Centralized storage for app metadata and default values

### Modified Capabilities

- None

## Impact

- New file: `src/constants.ts`
- Modified files: `src/index.ts`, `src/config/index.ts`
- No changes to core functionality (parsing, layout, rendering)
- No new dependencies required
