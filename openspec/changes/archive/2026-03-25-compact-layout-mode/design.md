## Context

Currently, the LayoutEngine calculates spacing with a cap and minimum, which can add extra horizontal padding. The spacing calculation (lines 44-51 in layout-engine.ts) uses:
- `Math.floor(remainingWidth / (cols + 1))` for spacing
- Caps at 25
- Minimum is `defaultSpacingWidth` (10)

This means even when there's excess width, the spacing doesn't fully utilize it. The diagram doesn't start from column 0.

## Goals / Non-Goals

**Goals:**
- Implement `spaced` layout mode: diagram uses full width [0..maxWidth] with minimal horizontal padding
- Implement `compact` layout mode: reduced spacing between tables without overlapping
- Update CLI `--layout` option to accept `spaced` (default) and `compact` values
- Update help text

**Non-Goals:**
- Changing vertical spacing behavior
- Adding more layout modes beyond spaced/compact

## Decisions

1. **Layout mode implementation:**
   - Add `layoutMode` property to LayoutOptions in types
   - Pass layout mode from CLI through config to LayoutEngine
   - In LayoutEngine, apply different spacing calculations based on mode

2. **Spaced mode (default):**
   - Remove horizontal padding by setting left margin to 0
   - Use maximum available width for spacing between tables
   - Let spacing fill remaining space, no cap

3. **Compact mode:**
   - Reduce default spacing width (e.g., from 10 to 3-5)
   - Reduce default spacing height slightly
   - Ensure no overlapping by using minimum required cell sizes

4. **CLI changes:**
   - Update parser.ts to accept `spaced` and `compact` values for --layout
   - Update help.ts to document new values

## Risks / Trade-offs

- Compact mode might make complex diagrams harder to read due to tighter spacing
- Spaced mode with full width might look different than current behavior
