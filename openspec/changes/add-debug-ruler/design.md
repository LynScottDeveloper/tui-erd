## Context

The ER diagram renderer already has debug visualization capabilities controlled by `NODE_ENV=development` and the `--debug` flag. Currently it shows cell corner markers and checkpoint positions. A ruler at the top of the output will help users verify the diagram width and table positioning.

## Goals / Non-Goals

**Goals:**
- Display a character-position ruler above the diagram in debug mode
- Ruler spans exactly `--max-width` characters
- Ruler uses an easy-to-read pattern showing position markers (e.g., every 10 characters)

**Non-Goals:**
- Changing existing debug visualization behavior (cell markers, checkpoints)
- Adding ruler to non-debug output
- Making ruler configurable (fixed format is sufficient)

## Decisions

### 1. Ruler Format
**Decision**: Use dash characters (`-`) as filler with numbers at intervals (e.g., `---------1---------2...`)

**Rationale**: Simple, low visual noise, easy to read. Numbers every 10 characters provide sufficient reference points for `--max-width` values up to 200+.

**Alternatives considered**:
- Tick marks only (no numbers): Harder to determine exact position
- Numbers at every position: Too visually cluttered
- Different marker characters: `-` is standard terminal ruler convention

### 2. Ruler Position
**Decision**: Render ruler at y=0 (top of output), before the diagram content

**Rationale**: Natural place for a ruler - above the content it measures. The debug output already has blank lines at the top from ANSI color codes.

### 3. Integration Point
**Decision**: Add ruler rendering in `erd-renderer.ts` `formatOutput()` method, before drawing tables

**Rationale**: Keep all debug visualization in one place. The `formatOutput` method already receives `grid.totalWidth` which equals `maxWidth`.

## Risks / Trade-offs

- **Risk**: Ruler might be hidden by terminal line wrapping if lines are too long
  - **Mitigation**: Ruler width always equals `maxWidth`, so it won't exceed terminal width when `--max-width` is set appropriately

- **Risk**: ANSI color codes at start of each line might shift ruler alignment
  - **Mitigation**: Ruler is rendered into the `charGrid` at the character level, not as raw output, so alignment is preserved

## Open Questions

None - the implementation is straightforward.
