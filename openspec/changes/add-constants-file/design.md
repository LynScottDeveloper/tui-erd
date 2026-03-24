## Context

The tui-erd application currently has hardcoded values scattered across files:
- App metadata (name, version, author, description) in `src/index.ts`
- Default config values in `src/config/index.ts`

This makes maintenance difficult - updating version requires changes in multiple places.

## Goals / Non-Goals

**Goals:**
- Create `src/constants.ts` with app metadata constants
- Define app name, version, author, and description in constants.ts
- Keep default configuration values in config/index.ts (as per user requirement)
- Update index.ts to use constants from the new file

**Non-Goals:**
- Do NOT move default config values from config/index.ts
- No changes to config loading logic
- No new features beyond centralizing metadata

## Decisions

1. **Constants file location**: Create `src/constants.ts` at the root level
   - Alternative: Put in src/utils/constants.ts - rejected, constants are not utilities

2. **What to include in constants.ts**: App metadata only
   - APP_NAME, APP_VERSION, APP_AUTHOR, APP_DESCRIPTION
   - Default config values stay in src/config/index.ts per requirement

3. **Export format**: Use named exports
   - Alternative: Use namespace export - rejected, less common in TypeScript projects

## Risks / Trade-offs

- **Risk**: Forgetting to update constants.ts when metadata changes → **Mitigation**: Document the file location
- **Risk**: Import conflicts with existing modules → **Mitigation**: Use unique, clear constant names
