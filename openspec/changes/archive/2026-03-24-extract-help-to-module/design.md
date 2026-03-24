## Context

The help display logic (`showHelp()` function) is currently defined inline in `src/index.ts` along with the CLI entry point logic. This makes the code harder to test and maintain.

## Goals / Non-Goals

**Goals:**
- Extract `showHelp()` function to `src/utils/help.ts`
- Export a `showHelp()` function from the new module that can be imported in index.ts
- Keep the function using constants from `src/constants.ts`

**Non-Goals:**
- No changes to help output content or formatting
- No new features beyond extraction
- No changes to help trigger logic

## Decisions

1. **Module location**: Create `src/utils/help.ts` in the existing utils directory
   - Alternative: Create `src/help.ts` at root - rejected, utils directory is the right place for helper modules

2. **Export approach**: Export `showHelp` as a named export
   - Alternative: Export as default - rejected, named exports are more explicit

3. **Dependencies**: Import constants from `src/constants.ts` in the new help module

## Risks / Trade-offs

- **Risk**: Import cycles if help.ts imports from index.ts → **Mitigation**: Ensure help.ts only imports from constants.ts and other standalone modules
- **Risk**: Breaking changes to help output → **Mitigation**: Test that help displays correctly after refactor
