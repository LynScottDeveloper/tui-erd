## Context

Currently, the CLI only renders the ERD diagram. Users want additional schema metadata displayed below the diagram for quick reference. This requires adding a new flag and rendering logic.

## Goals / Non-Goals

**Goals:**
- Add `-s` / `--stats` boolean flag (default: off/false)
- Display stats table below ERD when flag is enabled
- Show: table count, relationship count, database type, indexes count
- Format as clean ASCII table with label/value columns

**Non-Goals:**
- Query live database for runtime stats (only analyze parsed schema)
- Support for complex database introspection - keep to static schema analysis

## Decisions

1. **Stats calculation location**: Calculate stats in index.js after parsing, pass to renderer
   
   **Rationale**: Parser already has all the information needed (tables, columns, foreign keys). Renderer can format it for display.

2. **Stats table format**: Use ASCII table format matching ERD style
   
   **Rationale**: Consistent visual style with the diagram itself. Use borders like `+------+-------+`.

3. **Stats content**:
   - Database Type (from --type flag, default: sqlite)
   - Tables (count)
   - Relationships/Foreign Keys (count)
   - Indexes (count, from columns with indexes if available)
   - Total Columns (sum of all columns across tables)

4. **Integration approach**: Modify ERDRenderer to accept optional stats data and append to output
   
   **Rationale**: Keeps all rendering logic in one place. Pass stats as optional parameter to render() method.

## Risks / Trade-offs

- **[Risk]** Stats table could make output very long → **Mitigation**: Keep stats concise, one line per stat
- **[Risk]** Need to parse boolean flag like --color → **Mitigation**: Reuse boolean-parser utility

## Migration Plan

1. Add CLI option in index.js using `[value]` syntax like --color
2. Pass stats flag through config to renderer
3. In ERDRenderer, calculate stats from tables data if flag enabled
4. Append formatted stats table to output string
5. No migration needed - new feature, non-breaking

## Open Questions

None - approach is straightforward.