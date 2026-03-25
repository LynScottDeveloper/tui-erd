## Why

During development and debugging of the checkpoint routing system, it's difficult to visualize exactly where checkpoints are positioned. Developers need a way to see checkpoint locations to verify routing is working correctly.

## What Changes

- Add new CLI flag `-d, --debug` (boolean, default: false)
- When enabled, draw a green '@' character at each checkpoint location
- Only available in development mode (not production)
- Update help text to show this option

## Capabilities

### New Capabilities
- `debug-visualization`: Draw debug markers at checkpoint positions

### Modified Capabilities
- `cli-options`: Add `--debug` / `-d` flag for debug mode

## Impact

- `src/cli/parser.ts` - Add debug flag to CLI options
- `src/renderer/erd-renderer.ts` - Add checkpoint debug visualization
- `src/utils/help.ts` - Update help text
