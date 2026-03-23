## 1. Add TypeScript dependencies

- [x] 1.1 Add typescript as dev dependency
- [x] 1.2 Add @types/node as dev dependency
- [x] 1.3 Add @types/commander as dev dependency

## 2. Create TypeScript configuration

- [x] 2.1 Create tsconfig.json with Node 18+ settings
- [x] 2.2 Configure strict mode, CommonJS modules, ES2022 target
- [x] 2.3 Set up declaration files and outDir

## 3. Create type definitions

- [x] 3.1 Create src/types/index.ts with data model interfaces
- [x] 3.2 Define Column, ForeignKey, Table, IR interfaces
- [x] 3.3 Define CLIOptions, Config interfaces
- [x] 3.4 Define RenderOptions, TablePosition interfaces

## 4. Convert model and types

- [x] 4.1 Convert src/model/index.js to src/model/index.ts
- [x] 4.2 Add types to Table, Column, ForeignKey classes
- [x] 4.3 Update createTableIR and validateIR functions with types

## 5. Convert parser

- [x] 5.1 Convert src/parser/sql-parser.js to src/parser/sql-parser.ts
- [x] 5.2 Add types for parse result and parsing functions

## 6. Convert config

- [x] 6.1 Convert src/config/index.js to src/config/index.ts
- [x] 6.2 Add types for Config, DEFAULT_CONFIG
- [x] 6.3 Add types for loadConfig function parameters

## 7. Convert utils

- [x] 7.1 Convert src/utils/boolean-parser.js to src/utils/boolean-parser.ts
- [x] 7.2 Add types for parseBooleanValue function

## 8. Convert renderers

- [x] 8.1 Convert src/renderer/table-renderer.js to src/renderer/table-renderer.ts
- [x] 8.2 Convert src/renderer/line-renderer.js to src/renderer/line-renderer.ts
- [x] 8.3 Convert src/renderer/erd-renderer.js to src/renderer/erd-renderer.ts
- [x] 8.4 Add types for all renderer options and return types

## 9. Convert layout

- [x] 9.1 Convert src/layout/layout-engine.js to src/layout/layout-engine.ts
- [x] 9.2 Add types for layout positions and grid metadata

## 10. Convert CLI entry point

- [x] 10.1 Convert src/index.js to src/index.ts
- [x] 10.2 Update imports/exports to use .ts extensions or remove extensions
- [x] 10.3 Add types for main function and CLI options

## 11. Update package.json

- [x] 11.1 Update package.json with TypeScript build scripts
- [x] 11.2 Add main entry point for compiled output
- [x] 11.3 Add types field for TypeScript declarations

## 12. Test and verify

- [x] 12.1 Run `tsc` to verify compilation
- [x] 12.2 Run `ts-node src/index.ts -f sample/sqlite-schema.sql` to verify functionality
- [x] 12.3 Test all CLI flags work with TypeScript version
- [ ] 12.4 Verify npm package is valid (if publishing)

## 13. Additional tasks completed

- [x] Add ts-jest for TypeScript test support
- [x] Add @types/jest for test type definitions
- [x] Create jest.config.js with ts-jest configuration
- [x] Convert all test files from .js to .ts
- [x] Fix CLI exit issue (use node dist/index.js instead of ts-node-dev)