## Why

The current debug checkpoint visualization uses '@' characters at checkpoint positions, but this doesn't clearly show the underlying grid structure of table cells vs spacing cells. Visualizing the actual cell boundaries with colored markers will make debugging the layout engine easier and more intuitive.

## What Changes

- Keep existing '@' markers at checkpoint positions (center of spacing cells)
- Add green '+' at top-right corner of every table cell (gridX%2===1 && gridY%2===1)
- Add blue '+' at top-right corner of every spacing cell (other cells)
- Keep the `-d, --debug` flag only available in development mode (NODE_ENV=development)

## Capabilities

### New Capabilities
- `debug-cell-markers`: Debug visualization showing cell structure with colored corner markers

### Modified Capabilities
- None - this is a new debug feature

## Impact

- Modified: `src/renderer/erd-renderer.ts` - Update debug rendering logic
- No impact on normal user-facing functionality (debug flag only works in dev mode)