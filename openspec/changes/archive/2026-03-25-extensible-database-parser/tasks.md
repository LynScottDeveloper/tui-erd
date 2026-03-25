## 1. Infrastructure Setup

- [x] 1.1 Create `src/parser/adapters/` directory
- [x] 1.2 Create `src/parser/base-parser.ts` with abstract SqlParser class
- [x] 1.3 Create `src/parser/factory.ts` for adapter selection

## 2. Base Parser Implementation

- [x] 2.1 Define abstract `parse()` method in base parser
- [x] 2.2 Define abstract `detectType()` method in base parser
- [x] 2.3 Move common parsing logic from sql-parser.ts to base class
- [x] 2.4 Create common utility functions (extractStatements, splitIntoParts, resolveForeignKeys)

## 3. SQLite Adapter Implementation

- [x] 3.1 Create `src/parser/adapters/sqlite-adapter.ts`
- [x] 3.2 Migrate existing sql-parser.ts logic to SQLite adapter
- [x] 3.3 Implement SQLite-specific type handling
- [x] 3.4 Add tests for SQLite adapter

## 4. MySQL Adapter Implementation

- [x] 4.1 Create `src/parser/adapters/mysql-adapter.ts`
- [x] 4.2 Implement AUTO_INCREMENT handling
- [x] 4.3 Implement backtick identifier parsing
- [x] 4.4 Implement ENUM and SET types
- [x] 4.5 Add tests for MySQL adapter

## 5. PostgreSQL Adapter Implementation

- [x] 5.1 Create `src/parser/adapters/postgres-adapter.ts`
- [x] 5.2 Implement SERIAL/BIGSERIAL/SMALLSERIAL handling
- [x] 5.3 Implement UUID, JSON, JSONB types
- [x] 5.4 Implement schema-qualified names
- [x] 5.5 Add tests for PostgreSQL adapter

## 6. Oracle Adapter Implementation

- [x] 6.1 Create `src/parser/adapters/oracle-adapter.ts`
- [x] 6.2 Implement NUMBER type with precision/scale
- [x] 6.3 Implement VARCHAR2, CLOB, BLOB types
- [x] 6.4 Add tests for Oracle adapter

## 7. SQL Server Adapter Implementation

- [x] 7.1 Create `src/parser/adapters/sqlserver-adapter.ts`
- [x] 7.2 Implement IDENTITY property
- [x] 7.3 Implement NVARCHAR, NCHAR Unicode types
- [x] 7.4 Implement VARCHAR(MAX), NVARCHAR(MAX)
- [x] 7.5 Add tests for SQL Server adapter

## 8. MariaDB Adapter Implementation

- [x] 8.1 Create `src/parser/adapters/mariadb-adapter.ts`
- [x] 8.2 Extend from MySQL adapter (inherit shared behavior)
- [x] 8.3 Implement generated/virtual columns
- [x] 8.4 Implement JSON type (MariaDB 10.2+)
- [x] 8.5 Add tests for MariaDB adapter

## 9. Factory and Integration

- [x] 9.1 Implement ParserFactory.create() method
- [x] 9.2 Implement ParserFactory.detect() auto-detection
- [x] 9.3 Wire CLI `--type` flag to factory
- [x] 9.4 Ensure backward compatibility with existing parseSql() function

## 10. Testing and Validation

- [x] 10.1 Run existing tests to verify backward compatibility
- [x] 10.2 Test each adapter with sample SQL
- [x] 10.3 Verify auto-detection works for all database types
