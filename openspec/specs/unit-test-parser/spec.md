# unit-test-parser Specification

## Purpose
TBD - created by archiving change add-unit-test-coverage. Update Purpose after archive.
## Requirements
### Requirement: SQL parsing
The system SHALL parse SQL CREATE TABLE statements into Table objects.

#### Scenario: Parse simple table
- **WHEN** parse() is called with "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);"
- **THEN** it SHALL return IR with a Table named "users" with columns id and name

#### Scenario: Parse table with foreign key
- **WHEN** parse() is called with table containing FK constraint
- **THEN** the Table SHALL have foreignKeys array with the reference

#### Scenario: Parse multiple tables
- **WHEN** parse() is called with multiple CREATE TABLE statements
- **THEN** the IR SHALL contain all tables

### Requirement: Statement extraction
The system SHALL split SQL content into individual statements.

#### Scenario: Split at semicolons
- **WHEN** extractStatements() is called with "CREATE TABLE a(); CREATE TABLE b();"
- **THEN** it SHALL return array of two statements

#### Scenario: Handle nested parentheses
- **WHEN** extractStatements() is called with "CREATE TABLE t (col TYPE(10));"
- **THEN** it SHALL not split inside parentheses

### Requirement: Table body parsing
The system SHALL extract column and constraint definitions from table body.

#### Scenario: Parse columns and constraints
- **WHEN** parseTableBody() is called with table body containing columns and PRIMARY KEY
- **THEN** it SHALL return Table with columns and primaryKey set

#### Scenario: Parse foreign key constraint
- **WHEN** parseTableBody() is called with FOREIGN KEY constraint
- **THEN** the Table SHALL have foreignKeys array populated

### Requirement: Parser factory creates correct parser
The system SHALL create the appropriate parser for each database type.

#### Scenario: Create SQLite parser
- **WHEN** ParserFactory.create("sqlite") is called
- **THEN** it SHALL return SqlParser instance for SQLite

#### Scenario: Create MySQL parser
- **WHEN** ParserFactory.create("mysql") is called
- **THEN** it SHALL return SqlParser instance for MySQL

### Requirement: Database adapters
The system SHALL use adapter-specific parsing logic for each database type.

#### Scenario: SQLite adapter handles INTEGER
- **WHEN** SQLite adapter parses column with type "INTEGER"
- **THEN** column type SHALL be "INTEGER"

#### Scenario: PostgreSQL adapter handles serial
- **WHEN** PostgreSQL adapter parses "SERIAL" type
- **THEN** column type SHALL be mapped correctly

