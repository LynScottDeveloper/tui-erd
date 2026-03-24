## Context

The current `src/parser/sql-parser.ts` contains a single `parseSql()` function that handles SQLite/standard SQL syntax. Users need to parse SQL from different database systems, each with unique dialect quirks:
- **SQLite**: Basic types, inline constraints
- **MySQL**: AUTO_INCREMENT, ENUM, SET types, backtick identifiers
- **PostgreSQL**: SERIAL, UUID, JSON types, schema-qualified names
- **Oracle**: NUMBER types, VARCHAR2, nested tables
- **SQL Server**: IDENTITY, NVARCHAR, schema prefixes
- **MariaDB**: AUTO_INCREMENT, similar to MySQL

The CLI already supports a `--type` flag (seen in `RenderOptions.dbType` and `CLIOptions.type`), but it's not wired to the parser.

## Goals / Non-Goals

**Goals:**
- Create extensible parser architecture with pluggable database adapters
- Support SQLite, MySQL, PostgreSQL, Oracle, SQL Server, and MariaDB
- Maintain backward compatibility with existing API
- Allow easy addition of new database adapters in the future

**Non-Goals:**
- Runtime database connection (parsing SQL files only)
- Query execution or database introspection
- Migration between database types

## Decisions

1. **Adapter Pattern**: Use a base abstract class with concrete implementations for each database type
   - Rationale: Clear separation of concerns, each adapter encapsulates its dialect-specific logic
   - Alternative: Strategy pattern with interfaces - similar but adapter provides clearer hierarchy

2. **Factory for Adapter Selection**: Create a factory class to instantiate the correct adapter
   - Rationale: Decouples caller from concrete implementations, supports auto-detection
   - Auto-detection based on SQL syntax hints (e.g., `SERIAL` → PostgreSQL, `AUTO_INCREMENT` → MySQL/MariaDB)

3. **Backward Compatibility**: Keep `parseSql()` function that delegates to default adapter
   - Rationale: Existing code continues to work without modification

4. **Adapter Location**: New `src/parser/adapters/` directory
   - Rationale: Clean organization, each adapter in its own file

## Risks / Trade-offs

- **[Risk] Dialect overlap**: MySQL and MariaDB are very similar
  - → Mitigation: MariaDB adapter inherits from MySQL adapter, overrides only differences

- **[Risk] Complex SQL not supported**: Some advanced features may not parse correctly
  - → Mitigation: Each adapter handles common cases; unsupported syntax falls back gracefully

- **[Risk] Parser regex complexity**: Each dialect needs careful regex patterns
  - → Mitigation: Start with core CREATE TABLE parsing; add sophistication incrementally

## Migration Plan

1. Create `src/parser/base-parser.ts` with abstract `SqlParser` class
2. Move current parsing logic to `src/parser/adapters/sqlite-adapter.ts`
3. Create adapters for MySQL, PostgreSQL, Oracle, SQL Server, MariaDB
4. Create `src/parser/factory.ts` for adapter selection
5. Update `src/parser/index.ts` exports
6. Wire CLI `--type` flag to factory
7. Add tests for each adapter
