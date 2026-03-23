## Context

The project currently consists of 9 JavaScript files in the `src/` directory. The goal is to convert to TypeScript while maintaining all existing functionality and adding proper type safety.

## Goals / Non-Goals

**Goals:**
- Convert all source files from .js to .ts
- Create TypeScript interfaces/types for all data models
- Add tsconfig.json with appropriate settings
- Update package.json for TypeScript and npm publishing
- Ensure project runs correctly with TypeScript
- Keep external dependencies minimal (only TypeScript + Commander types)

**Non-Goals:**
- Add runtime type checking (keep JavaScript runtime behavior)
- Change project architecture or file organization
- Add unit tests (out of scope)
- Add ESBuild/TSC bundling for distribution (keep simple ts-node execution)

## Decisions

1. **TypeScript version**: Use TypeScript 5.x (latest stable)

2. **tsconfig settings**:
   - `target`: ES2022 (Node 18+)
   - `module`: CommonJS (for compatibility)
   - `strict`: true (full type safety)
   - `esModuleInterop`: true
   - `outDir`: ./dist for compiled output
   - `declaration`: true for .d.ts files

3. **Dependencies to add**:
   - `typescript`: ^5.x (dev dependency)
   - `@types/node`: ^20.x (dev dependency)
   - `@types/commander`: ^12.x (dev dependency)

4. **Type structure**:
   - Create `src/types/index.ts` for all shared types
   - Types: Column, ForeignKey, Table, IR, CLIOptions, RenderOptions, Config

5. **Build approach**: Use `tsc` to compile, keep original src/ structure

## Risks / Trade-offs

- **[Risk]** Migration may reveal hidden JavaScript bugs → **Mitigation**: Test thoroughly after conversion
- **[Risk]** Build complexity increases → **Mitigation**: Keep simple - just `tsc` compile, no complex bundling
- **[Risk]** Performance impact → **Mitigation**: No runtime impact - types are compile-time only

## Migration Plan

1. Add TypeScript and types as dev dependencies
2. Create tsconfig.json
3. Create types file with all interfaces
4. Convert each .js file to .ts, adding types as needed
5. Update package.json with types field and exports
6. Test with `ts-node src/index.ts` or compiled output

## Open Questions

None - approach is straightforward.