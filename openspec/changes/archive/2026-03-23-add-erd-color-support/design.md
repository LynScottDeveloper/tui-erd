## Context

The tui-erd project currently renders ERD diagrams in the terminal. It has basic color support via the `--color` flag, but all text is rendered in a single color. The goal is to add specific colors for:
- Primary key (PK) columns: light green
- Foreign key (FK) columns: light blue
- Add vertical padding (2 empty lines before and after the diagram)

The current implementation in `src/renderer/table-renderer.js` marks PK columns with a `*` prefix and FK columns with a ` (FK)` suffix, but doesn't apply any colors.

## Goals / Non-Goals

**Goals:**
- Add ANSI color codes for PK columns (light green: `\x1b[92m` or similar)
- Add ANSI color codes for FK columns (light blue: `\x1b[94m` or similar)
- Apply colors only when color is enabled (respect the `--color` flag)
- Add 2 empty lines before and after the ERD diagram output

**Non-Goals:**
- Change the `*` prefix or `(FK)` suffix notation - colors are additive
- Add colors for non-PK/FK columns
- Change the CLI interface - no new flags required

## Decisions

1. **Color implementation approach**: Use ANSI escape codes directly in the output strings rather than a library
   
   **Rationale**: The project currently has basic color support but uses simple boolean toggle. Adding raw ANSI codes keeps dependencies minimal and matches the existing simple approach.

2. **Color codes**:
   - PK (light green): `\x1b[38;5;82m` (bright green) or `\x1b[32m` (green)
   - FK (light blue): `\x1b[38;5;75m` (light blue) or `\x1b[34m` (blue)
   - Reset: `\x1b[0m`
   
   **Choice**: Use `\x1b[92m` (bright green) for PK and `\x1b[94m` (bright blue) for FK for better contrast in terminal

3. **Padding implementation**: Modify `formatOutput` in `src/renderer/erd-renderer.js` to add padding
   
   **Rationale**: The padding should be added at the output level, not in each table, to ensure consistent spacing around the entire diagram

## Risks / Trade-offs

- **[Risk]** Colors may not render correctly on all terminals → **Mitigation**: Use standard ANSI codes that work on most modern terminals
- **[Risk]** Existing output parsing might break if tools expect plain text → **Mitigation**: Colors are only applied when `--color on` is set (default behavior), users can disable with `--color off`
- **[Risk]** Adding color codes increases string length → **Mitigation**: This is cosmetic only and doesn't affect layout calculations

## Migration Plan

1. Implement color logic in `table-renderer.js`
2. Add padding in `erd-renderer.js` `formatOutput` method
3. Test with existing sample schemas
4. No migration needed - this is a new feature with no data changes

## Open Questions

- Should the table header (table name) also be colored? → **Decision**: No, keep table headers as-is, only color PK/FK column names
- Should PK+FK columns (primary key that is also foreign key) show both colors? → **Decision**: Prioritize PK color (green) as it's more significant