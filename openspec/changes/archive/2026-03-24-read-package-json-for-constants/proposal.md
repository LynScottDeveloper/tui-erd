## Why

The application currently has hardcoded values in `src/constants.ts` that duplicate information already present in `package.json`. This creates a maintenance burden - when version or author changes, both files must be updated. `package.json` should be the single source of truth for app metadata.

## What Changes

- Modify `src/constants.ts` to read values from `package.json` instead of hardcoding them
- Import and read package.json at runtime to get name, version, author, and description
- Keep constants.ts as the export point, but source values from package.json

## Capabilities

### New Capabilities

- `package-json-constants`: Read app metadata from package.json at runtime

### Modified Capabilities

- None

## Impact

- Modified files: `src/constants.ts`
- No new files required
- No changes to API - constants still exported the same way
