## 1. CLI Unit Tests

- [x] 1.1 Create tests/cli/parser.test.ts with parseArgs() tests
- [x] 1.2 Add hasHelpFlag() tests for -h, --help, /? flags
- [x] 1.3 Test CLIOptions interface with all options
- [x] 1.4 Create tests/cli/index.test.ts for exports verification

## 2. Config Unit Tests

- [x] 2.1 Create tests/config/index.test.ts
- [x] 2.2 Test findConfigFile() for local and home directory
- [x] 2.3 Test loadConfig() with default values
- [x] 2.4 Test loadConfig() with CLI overrides
- [x] 2.5 Test validateConfig() with valid and invalid keys
- [x] 2.6 Test getConfigSchema() return value

## 3. Layout Unit Tests

- [x] 3.1 Create tests/layout/layout-engine.test.ts
- [x] 3.2 Test layout() with empty tables array
- [x] 3.3 Test layout() with single table
- [x] 3.4 Test layout() with multiple tables (grid arrangement)
- [x] 3.5 Test calculateTableWidth() with PK and FK columns
- [x] 3.6 Test getTableHeight() with various column counts
- [x] 3.7 Test getBestLayout() with random optimization
- [x] 3.8 Test layoutDetail() for detail layout mode

## 4. Parser Unit Tests

- [x] 4.1 Create tests/parser/base-parser.test.ts
- [x] 4.2 Test extractStatements() with simple SQL
- [x] 4.3 Test extractStatements() with nested parentheses
- [x] 4.4 Test splitIntoParts() for column parsing
- [x] 4.5 Test resolveForeignKeys() for table relationships
- [x] 4.6 Test parseTableName() extraction
- [x] 4.7 Test parseTableBody() with columns and constraints
- [x] 4.8 Create tests/parser/sql-parser.test.ts
- [x] 4.9 Test SqlParser.parse() for basic table creation
- [x] 4.10 Test SqlParser.parse() with foreign keys
- [x] 4.11 Test SqlParser.parse() with multiple tables
- [x] 4.12 Create tests/parser/factory.test.ts
- [x] 4.13 Test ParserFactory.create() for all database types

## 5. Renderer Unit Tests

- [x] 5.1 Create tests/renderer/erd-renderer.test.ts
- [x] 5.2 Test ERDRenderer.render() with empty tables
- [x] 5.3 Test ERDRenderer.render() with single table
- [x] 5.4 Test ERDRenderer.render() with multiple tables
- [x] 5.5 Test calculateStats() for schema statistics
- [x] 5.6 Test formatStats() for output formatting
- [x] 5.7 Test generateDebugRuler() with various widths
- [x] 5.8 Test applyColors() with color enabled
- [x] 5.9 Test applyColors() with invert enabled
- [x] 5.10 Create tests/renderer/line-renderer.test.ts
- [x] 5.11 Create tests/renderer/table-renderer.test.ts
- [x] 5.12 Test table rendering with various widths/heights

## 6. Utils Unit Tests

- [x] 6.1 Create tests/utils/pathfinding.test.ts
- [x] 6.2 Test findPathBFS() with direct path
- [x] 6.3 Test findPathBFS() with path requiring turns
- [x] 6.4 Test findPathBFS() with disconnected checkpoints
- [x] 6.5 Create tests/utils/boolean-parser.test.ts
- [x] 6.6 Test parseBooleanValue() with true string values
- [x] 6.7 Test parseBooleanValue() with false string values
- [x] 6.8 Test parseBooleanValue() with invalid values
- [x] 6.9 Test parseBooleanValue() with boolean input
- [x] 6.10 Create tests/utils/help.test.ts for utility functions

## 7. Coverage Verification

- [x] 7.1 Run npm test -- --coverage
- [x] 7.2 Verify overall coverage meets 80% target
- [x] 7.3 Identify and address any low-coverage files
- [x] 7.4 Verify all source files have corresponding tests
