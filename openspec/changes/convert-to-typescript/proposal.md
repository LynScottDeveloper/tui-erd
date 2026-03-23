## Why

The project currently uses plain JavaScript which lacks type safety and scalability. Converting to TypeScript will provide compile-time type checking, better IDE support, self-documenting code, and make the project more maintainable as it grows. TypeScript also makes the project more suitable for publishing as a professional npm package.

## What Changes

- Convert all `.js` source files to `.ts` files with proper TypeScript types
- Add TypeScript configuration (`tsconfig.json`)
- Define TypeScript types for: Column, ForeignKey, Table, IR (Intermediate Representation), CLI options, config, rendering options
- Keep dependencies minimal - use only essential TypeScript tooling
- Update `package.json` with proper exports, types field, and TypeScript support
- Ensure project can be built and run with TypeScript

## Capabilities

### New Capabilities

- `typescript-conversion`: Full TypeScript conversion with types for all data models and interfaces

### Modified Capabilities

- None - this is a refactoring change

## Impact

- All `src/*.js` files converted to `src/*.ts`
- New files: `tsconfig.json`, types files
- Updated `package.json` with TypeScript build configuration
- No breaking changes to CLI interface or functionality