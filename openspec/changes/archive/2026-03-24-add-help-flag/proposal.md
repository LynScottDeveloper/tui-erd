## Why

The tui-erd CLI tool lacks a proper help flag that allows users to quickly view all available options and their descriptions. While Commander.js provides built-in help, users need an explicit way to display help information via the `-h` or `--help` flags to understand how to use the application.

## What Changes

- Add `-h, --help` flag to the CLI that displays comprehensive help information
- Add `/?` as an additional trigger for help display
- Help display should be exclusive - when help is triggered, no other parameters are processed
- Display app description, version, and author
- Show all available command-line options in a formatted table with short and long versions
- Include usage examples

## Capabilities

### New Capabilities

- `help-flag`: Displays help information including all CLI options, descriptions, and usage examples. Supports `-h`, `--help`, and `/?` triggers with exclusive behavior.

### Modified Capabilities

- None

## Impact

- CLI interface in `src/index.ts`
- No changes to core functionality (parsing, layout, rendering)
- No new dependencies required
