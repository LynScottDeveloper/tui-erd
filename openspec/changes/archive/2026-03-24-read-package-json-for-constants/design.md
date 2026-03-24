## Context

The `src/constants.ts` file currently has hardcoded values that duplicate `package.json`. This is error-prone as developers must remember to update both files.

## Goals / Non-Goals

**Goals:**
- Read name, version, author, and description from package.json
- Keep the same export interface (APP_NAME, APP_VERSION, etc.)
- Single source of truth in package.json

**Non-Goals:**
- No runtime package.json modification
- No changes to how constants are imported/exported
- No new features

## Decisions

1. **Reading approach**: Use `require()` to load package.json at runtime
   - Alternative: Use import with JSON module - rejected, requires TypeScript config change
   - Alternative: Build-time injection - rejected, more complex

2. **Caching**: Read once at module load time
   - Constants are exported as values, read when module is first imported

3. **Error handling**: Fall back to hardcoded defaults if package.json can't be read
   - This ensures CLI still works if package.json is missing or unreadable

## Risks / Trade-offs

- **Risk**: package.json not found → **Mitigation**: Provide fallback values
- **Risk**: Performance impact of reading file on every import → **Mitigation**: Module is cached after first require
