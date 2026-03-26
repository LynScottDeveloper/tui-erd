## Why

The current layout modes (spaced and compact) render tables in a grid with relationship lines connecting them. However, users often need more detailed field information without the visual complexity of a full ERD diagram. The detail layout mode provides a more readable, list-based view.

## What Changes

- **New**: Add `--layout=detail` option that renders tables as a vertical list with alternating spacing rows
- **Removed**: Relationship lines are not rendered in detail mode
- **Modified**: Tables in detail mode include additional field metadata: type, index, unique, required/optional, default value

## Capabilities

### New Capabilities
- `detail-layout`: Defines the detail layout mode behavior with list-based table rendering

### Modified Capabilities
- `layout-mode`: Add detail mode to existing layout modes (spaced, compact)

## Impact

- `src/cli/options.ts` - Add detail option to --layout flag
- `src/renderer/layout.ts` - Detail layout rendering logic
- `src/renderer/table.ts` - Enhanced table with field metadata columns
- `src/renderer/lines.ts` - Skip line rendering in detail mode