## Why

The `src/index.ts` file currently contains mixed concerns - CLI parsing, configuration loading, file reading, SQL parsing, layout computation, and rendering all in one `main()` function. This makes the code hard to test, maintain, and extend. The src/cli/ directory exists but is empty, and should be used to handle all CLI-related concerns with a clean action dispatch pattern.

## What Changes

- Refactor src/index.ts main() to be clean - only dispatches to actions
- Create src/cli/ folder structure with:
  - src/cli/parser.ts - CLI option parsing (handles ALL options/params)
  - src/cli/actions/index.ts - Action dispatcher
  - src/cli/actions/help-action.ts - Handle help display (-h, --help, /?)
  - src/cli/actions/render-action.ts - Handle ERD rendering (-f, --file)
  - Each CLI option/param has its own dedicated action following the same pattern
- Actions follow a common interface pattern: receive parsed options, return result
- Logic remains in dedicated modules (parser, layout, renderer)
- Move hasHelpFlag() check to cli/parser

## Capabilities

### New Capabilities

- `cli-action-pattern`: Generic action dispatch pattern for CLI
- `cli-parser`: Separate CLI argument parsing module handling ALL options
- `help-action`: Help display as a dedicated action (-h, --help, /?)
- `render-action`: ERD rendering as a dedicated action (-f, --file)
- `type-action`: Database type option handling (-t, --type)
- `color-action`: Color option handling (-c, --color)
- `stats-action`: Stats display option handling (-s, --stats)
- `theme-action`: Theme option handling (--theme)
- `max-width-action`: Max width option handling (--max-width)
- `layout-action`: Layout type option handling (--layout)

### Modified Capabilities

- None

## Impact

- New files in src/cli/ directory
- Modified: src/index.ts (simplified main)
- No changes to core functionality
