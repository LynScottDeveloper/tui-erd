## Context

The tui-erd CLI tool parses SQL schema files and renders ERD diagrams. Current error handling:
- File-level errors (not found, read errors, unsupported DB type) show clear messages
- SQL parsing errors are caught
- Layout and render stage errors are NOT caught - can crash with stack traces
- Parser silently ignores malformed input (lenient parsing)
- `validateIR()` function exists in `src/model/index.ts` but is NOT used

## Goals / Non-Goals

**Goals:**
- All errors exit gracefully with code 1 and helpful messages
- No unhandled exceptions or raw stack traces shown to users
- Layout and render errors are caught and reported
- Empty schema shows helpful message and exits with code 0

**Non-Goals:**
- Change parser behavior (keep lenient parsing)
- Add schema validation beyond what validateIR() provides
- Add new error types or categories
- Change behavior for valid inputs

## Decisions

1. **Wrap in try-catch at top level**: Use a single outer try-catch for unexpected errors, plus specific try-catches for layout and render stages

2. **Call existing validateIR()**: Already exists in src/model/index.ts - use it to validate parsed IR before proceeding

3. **Check for empty tables**: After parsing, check if ir.tables is empty and show message "No tables found in schema."

4. **Use existing error() function**: Already exists in codebase for graceful exits

## Risks / Trade-offs

- [Risk] Adding try-catch might mask real bugs during development → Mitigation: Keep error messages detailed
- [Risk] validateIR() might be too strict → Mitigation: It only checks for missing table names, columns, column names/types

## Open Questions

- None - implementation is straightforward based on analysis