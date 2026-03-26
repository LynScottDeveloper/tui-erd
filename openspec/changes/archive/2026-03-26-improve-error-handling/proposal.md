## Why

The tui-erd application has incomplete error handling that can lead to unexpected crashes with raw stack traces. The parser silently ignores malformed input, and the rendering pipeline lacks try-catch protection. This creates poor user experience when unexpected errors occur.

## What Changes

- Wrap all risky operations (file I/O, parsing, layout, render) in try-catch blocks with meaningful error messages
- Call existing `validateIR()` function to validate parsed schema data
- Add empty table check before rendering to prevent crashes
- Ensure all errors exit gracefully with code 1 instead of unhandled exceptions

## Capabilities

### New Capabilities
- `graceful-error-exit`: All errors result in clean exit with helpful messages, no stack traces

### Modified Capabilities
- (None - this improves existing error handling behavior)

## Impact

- `src/cli/actions/render-action.ts` - Main file to modify
- No external API changes
- Existing behavior preserved for valid inputs