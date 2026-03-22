## 1. Project Setup

- [x] 1.1 Initialize Node.js project with package.json
- [x] 1.2 Install dependencies (Commander.js, Blessed, Chalk)
- [x] 1.3 Create source directory structure (src/cli, src/config, src/parser, src/model, src/layout, src/renderer)
- [x] 1.4 Set up module entry points and exports
- [x] 1.5 Create basic index.js entry point

## 2. CLI Interface

- [x] 2.1 Set up Commander.js with --file, --type, --color, --theme, --max-width flags
- [x] 2.2 Add --help flag with usage documentation
- [x] 2.3 Implement CLI flag validation
- [x] 2.4 Wire up CLI to config loader and main pipeline

## 3. Configuration Management

- [x] 3.1 Create config loader module with file resolution logic
- [x] 3.2 Implement local directory config lookup
- [x] 3.3 Implement user home directory config fallback
- [x] 3.4 Add config schema validation
- [x] 3.5 Implement CLI flag override of config values
- [x] 3.6 Set up default values (maxWidth: 80, color: true, theme: dark, layout: auto)

## 4. SQL Parsing

- [x] 4.1 Create SQLite parser module
- [x] 4.2 Implement CREATE TABLE statement extraction
- [x] 4.3 Implement column name and type extraction
- [x] 4.4 Implement PRIMARY KEY detection (inline and constraint)
- [x] 4.5 Implement FOREIGN KEY extraction (inline REFERENCES and constraint)
- [x] 4.6 Create IR (intermediate representation) data model
- [x] 4.7 Handle parsing errors with line numbers
- [x] 4.8 Handle file not found errors

## 5. Data Model

- [x] 5.1 Define Table interface (name, columns, primaryKey, foreignKeys)
- [x] 5.2 Define Column interface (name, type)
- [x] 5.3 Define ForeignKey interface (column, references.table, references.column)
- [x] 5.4 Create IR schema validation

## 6. Layout Engine

- [x] 6.1 Create layout engine module
- [x] 6.2 Implement table dimension calculation based on content
- [x] 6.3 Implement topological sort of tables by relationships
- [x] 6.4 Implement grid-based packing algorithm
- [x] 6.5 Add width constraint enforcement (maxWidth)
- [x] 6.6 Implement multi-row wrapping for overflow
- [x] 6.7 Position related tables adjacently
- [x] 6.8 Ensure no table overlaps

## 7. ERD Rendering

- [x] 7.1 Create ASCII/Unicode box-drawing renderer module
- [x] 7.2 Implement table box rendering with borders
- [x] 7.3 Add column listing with primary key asterisk notation
- [x] 7.4 Add foreign key (FK) notation
- [x] 7.5 Implement relationship line drawing
- [x] 7.6 Integrate colors with Chalk for primary keys, foreign keys, table names
- [x] 7.7 Add --color off fallback (no color codes)
- [x] 7.8 Implement dark and light theme color schemes

## 8. Integration and Testing

- [x] 8.1 Create sample SQLite schema file for testing
- [x] 8.2 Write unit tests for SQL parser
- [x] 8.3 Write unit tests for layout engine
- [x] 8.4 Write unit tests for config loader
- [x] 8.5 Test end-to-end with sample schema
- [x] 8.6 Verify 80-column width constraint with complex schemas
- [x] 8.7 Test error handling scenarios

## 9. Documentation and Polish

- [x] 9.1 Add README with installation and usage instructions
- [x] 9.2 Document config file options
- [x] 9.3 Verify all CLI flags work as specified
- [x] 9.4 Test in various terminal environments
