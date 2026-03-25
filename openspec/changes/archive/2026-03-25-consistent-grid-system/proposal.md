## Why

The current grid system has inconsistent cell sizes - spacing cells between tables have varying widths and heights. This causes misalignment between debug markers (`+` corner markers and `@` checkpoint markers) and makes the layout less predictable. A consistent grid system with uniform cell dimensions will provide absolute alignment between all elements.

## What Changes

- Use uniform spacing width for all horizontal spacing cells (same width for every spacing column)
- Use uniform spacing height for all vertical spacing cells (same height for every spacing row)
- Recalculate all checkpoint positions to be centered in their uniformly-sized cells
- Keep debug markers (`+` and `@`) only visible when `--debug` flag is used
- Maintain table rendering at their calculated positions

## Capabilities

### New Capabilities
- `consistent-grid-system`: Uniform grid cells for consistent alignment

### Modified Capabilities
- None - this is a refactoring of the layout system internals

## Impact

- Modified: `src/layout/layout-engine.ts` - Grid creation and cell sizing
- No impact on user-facing functionality (debug markers already require dev mode)