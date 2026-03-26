## 1. CLI Unit Tests

- [ ] 1.1 Create tests/cli/parser.test.ts with parseArgs() tests
- [ ] 1.2 Add hasHelpFlag() tests for -h, --help, /? flags
- [ ] 1.3 Test CLIOptions interface with all options
- [ ] 1.4 Create tests/cli/index.test.ts for exports verification

## 2. Config Unit Tests

- [ ] 2.1 Create tests/config/index.test.ts
- [ ] 2.2 Test findConfigFile() for local and home directory
- [ ] 2.3 Test loadConfig() with default values
- [ ] 2.4 Test loadConfig() with CLI overrides
- [ ] 2.5 Test validateConfig() with valid and invalid keys
- [ ] 2.6 Test getConfigSchema() return value

## 3. Layout Unit Tests

- [ ] 3.1 Create tests/layout/layout-engine.test.ts
- [ ] 3.2 Test layout() with empty tables array
- [ ] 3.3 Test layout() with single table
- [ ] 3.4 Test layout() with multiple tables (grid arrangement)
- [ ] 3.5 Test calculateTableWidth() with PK and FK columns
- [ ] 3.6 Test getTableHeight() with various column counts
- [ ] 3.7 Test getBestLayout() with random optimization
- [ ] 3.8 Test layoutDetail() for detail layout mode

## 4. Parser Unit Tests

- [ ] 4.1 Create tests/parser/base-parser.test.ts
- [ ] 4.2 Test extractStatements() with simple SQL
- [ ] 4.3 Test extractStatements() with nested parentheses
- [ ] 4.4 Test splitIntoParts() for column parsing
- [ ] 4.5 Test resolveForeignKeys() for table relationships
- [ ] 4.6 Test parseTableName() extraction
- [ ] 4.7 Test parseTableBody() with columns and constraints
- [ ] 4.8 Create tests/parser/sql-parser.test.ts
- [ ] 4.9 Test SqlParser.parse() for basic table creation
- [ ] 4.10 Test SqlParser.parse() with foreign keys
- [ ] 4.11 Test SqlParser.parse() with multiple tables
- [ ] 4.12 Create tests/parser/factory.test.ts
- [ ] 4.13 Test ParserFactory.create() for all database types

## 5. Renderer Unit Tests

- [ ] 5.1 Create tests/renderer/erd-renderer.test.ts
- [ ] 5.2 Test ERDRenderer.render() with empty tables
- [ ] 5.3 Test ERDRenderer.render() with single table
- [ ] 5.4 Test ERDRenderer.render() with multiple tables
- [ ] 5.5 Test calculateStats() for schema statistics
- [ ] 5.6 Test formatStats() for output formatting
- [ ] 5.7 Test generateDebugRuler() with various widths
- [ ] 5.8 Test applyColors() with color enabled
- [ ] 5.9 Test applyColors() with invert enabled
- [ ] 5.10 Create tests/renderer/line-renderer.test.ts
- [ ] 5.11 Create tests/renderer/table-renderer.test.ts
- [ ] 5.12 Test table rendering with various widths/heights

## 6. Utils Unit Tests

- [ ] 6.1 Create tests/utils/pathfinding.test.ts
- [ ] 6.2 Test findPathBFS() with direct path
- [ ] 6.3 Test findPathBFS() with path requiring turns
- [ ] 6.4 Test findPathBFS() with disconnected checkpoints
- [ ] 6.5 Create tests/utils/boolean-parser.test.ts
- [ ] 6.6 Test parseBooleanValue() with true string values
- [ ] 6.7 Test parseBooleanValue() with false string values
- [ ] 6.8 Test parseBooleanValue() with invalid values
- [ ] 6.9 Test parseBooleanValue() with boolean input
- [ ] 6.10 Create tests/utils/help.test.ts for utility functions

## 7. Coverage Verification

- [ ] 7.1 Run npm test -- --coverage
- [ ] 7.2 Verify overall coverage meets 80% target
- [ ] 7.3 Identify and address any low-coverage files
- [ ] 7.4 Verify all source files have corresponding tests