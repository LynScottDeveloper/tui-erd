## Context

The application currently renders ERD diagrams using a dark theme with colored output. There is no theme switching capability - the output always uses dark backgrounds with colored text. Users working in bright environments or preferring light backgrounds need an alternative.

Current state:
- Theme is hardcoded in the renderer (dark theme with colored output)
- Config has an `invert` property (boolean) that can be set but is not connected to CLI
- Color codes are applied unconditionally (no invert-aware color mapping)

## Goals / Non-Goals

**Goals:**
- Add `--invert` CLI option with `-i` shortcut supporting `false` (default, dark theme) and `true` (light theme)
- Implement light theme with white background, black table borders/text (ANSI color 30)
- Keep PK/FK highlights colored in both themes (green for PK, magenta for FK)
- Keep relationship line colors intact in both themes
- Handle color-disabled mode (`--color false`) properly in both modes

**Non-Goals:**
- Add more themes beyond dark/light (future enhancement)
- Custom color schemes per theme (future enhancement)
- Terminal-specific theme detection (auto-detect)

## Decisions

1. **Invert flag rather than theme string**
   - Rationale: Boolean is simpler and matches user request for --invert
   - Alternative: Theme string ('dark'/'light') - rejected per user preference

2. **Color codes based on invert flag**
   - Rationale: Invert=true needs black (30) instead of current colors for table borders/text
   - Alternative: Hardcode colors - rejected as doesn't support invert mode

3. **PK/FK highlights keep colors in light theme**
   - Rationale: Visual distinction is important for identifying key fields
   - Alternative: Make them black in light theme - rejected as reduces usability

4. **Relationship lines keep colors in light theme**
   - Rationale: Lines already have semantic meaning through color, maintain that
   - Alternative: Black lines in light theme - rejected as reduces visual clarity

5. **Color disabled mode uses default terminal color**
   - Rationale: Users who disable colors want plain output regardless of invert
   - Alternative: Could use black for dark theme and white for light - rejected as inconsistent

## Risks / Trade-offs

- **[Risk] Terminal compatibility** → Light theme may not work well on all terminals. Mitigation: Test on common terminals, document known issues.
- **[Risk] Color code handling** → Some ANSI colors may look wrong on light backgrounds. Mitigation: Use colors tested to work on both, or allow fallback to default.
- **[Trade-off] More complexity in renderer** → Invert support adds conditional logic. Mitigation: Keep invert logic centralized, use helper functions.

## Migration Plan

1. Add invert to CLI parser with -i shortcut (backward compatible, defaults to false)
2. Add invert to config with default false
3. Update renderer to use invert-aware color lookup
4. Test both modes with various schemas
5. Update documentation

## Open Questions

- Should we also add invert to help text? (Yes, as part of CLI changes)
- Should the default invert be configurable via config file? (Future enhancement, not in scope)