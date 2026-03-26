## Why

When debugging layout issues in the ER diagram renderer, users need a visual reference to understand the horizontal space available and how tables are positioned within that space. A character ruler at the top of the debug output will make it easy to verify that the diagram width matches the `--max-width` setting.

## What Changes

- Add a horizontal character ruler displayed above the diagram when debug mode is enabled
- The ruler spans the full `--max-width` character count
- The ruler uses a repeating pattern (e.g., `---------1---------2...`) to indicate character positions
- The ruler only appears when BOTH `NODE_ENV=development` AND `-d`/`--debug` flag are present

## Capabilities

### New Capabilities
- `debug-ruler`: A character-position ruler displayed at the top of the debug output showing character positions from 0 to maxWidth

### Modified Capabilities
- `debug-cell-markers`: No requirement changes - this is an orthogonal enhancement to existing debug visualization

## Impact

- **Renderer**: New ruler rendering in `erd-renderer.ts` when debug mode is active
- **CLI**: No changes to argument parsing - the existing `-d` flag controls this feature
- **Layout**: No changes - the ruler is purely visual/debugging
