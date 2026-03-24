## Why

The current SQL parser only supports SQLite-style syntax. As users work with different database systems (MySQL, PostgreSQL, Oracle, SQL Server, MariaDB), they need a parser that can handle each database's unique SQL dialect. Making the parser extensible allows supporting multiple database types with their specific syntax variations.

## What Changes

- Refactor the existing `sql-parser.ts` into an extensible class-based architecture
- Create a base parser class with interface for database-specific adapters
- Implement individual adapters for each supported database type
- Add adapter selection logic based on database type detection or explicit configuration
- Support SQLite, MySQL, PostgreSQL, Oracle, SQL Server, and MariaDB

## Capabilities

### New Capabilities
- `sqlite-adapter`: Parser adapter for SQLite databases
- `mysql-adapter`: Parser adapter for MySQL databases
- `postgres-adapter`: Parser adapter for PostgreSQL databases
- `oracle-adapter`: Parser adapter for Oracle databases
- `sqlserver-adapter`: Parser adapter for SQL Server databases
- `mariadb-adapter`: Parser adapter for MariaDB databases
- `parser-factory`: Factory class to create the appropriate adapter based on db type

### Modified Capabilities
- (none - this is a new capability replacing the existing static parser)

## Impact

- Refactored `src/parser/sql-parser.ts` → becomes the base parser class
- New files in `src/parser/adapters/` for each database adapter
- New `src/parser/factory.ts` for adapter selection
- CLI updated to accept `--type` flag for database type selection
- Existing API remains backward compatible
