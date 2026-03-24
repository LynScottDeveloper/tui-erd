## Why

The help display logic is currently embedded directly in `src/index.ts` alongside the main CLI entry point. This violates separation of concerns - the help display functionality should be in its own module that can be imported and tested independently.

## What Changes

- Extract the `showHelp()` function from `src/index.ts` into a new `src/utils/help.ts` module
- Create a new `help` module that exports the help text generation functionality
- Update `src/index.ts` to import and use the new help module

## Capabilities

### New Capabilities

- `help-module`: Separate module for generating and displaying help information

### Modified Capabilities

- None

## Impact

- New file: `src/utils/help.ts`
- Modified files: `src/index.ts`
- No changes to core functionality (parsing, layout, rendering)
- No new dependencies required
