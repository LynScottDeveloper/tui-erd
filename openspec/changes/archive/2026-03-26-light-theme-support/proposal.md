## Why

The application currently only supports dark theme with colored output. Users who prefer light backgrounds or work in bright environments need a light theme option. Adding theme support with a light mode will improve usability for users in various lighting conditions while maintaining the existing dark theme as default.

## What Changes

- Add `--theme` CLI option (with `-t` shortcut) to select between `dark` (default) and `light` themes
- Implement light theme: white background, black table borders/text, PK/FK highlights in distinct colors
- Maintain relationship line colors in both themes
- Ensure colors work correctly when `--color` is disabled (show all text in default terminal color)
- Update theme selection to be part of config system

## Capabilities

### New Capabilities
- `theme-support`: Light and dark theme switching with proper color handling

### Modified Capabilities
- `cli-options`: Modified to add `--theme` option (already has theme property in config)

## Impact

- `src/config/index.ts`: Add theme to config with default value
- `src/cli/parser.ts`: Add `-t, --theme` option
- `src/renderer/erd-renderer.ts`: Implement theme-aware color logic
- `src/types/index.ts`: Theme-related type definitions