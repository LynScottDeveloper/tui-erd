## 1. Type System Updates

- [x] 1.1 Add TypeDefinition interface to src/types/index.ts
- [x] 1.2 Add IndexDefinition interface to src/types/index.ts
- [x] 1.3 Add customTypes and indexes to IR interface in src/types/index.ts

## 2. Base Parser Updates

- [x] 2.1 Add extractTypeStatements() method to base parser
- [x] 2.2 Add parseType() abstract method for adapters
- [x] 2.3 Add extractIndexStatements() method to base parser
- [x] 2.4 Add parseIndex() method to base parser

## 3. PostgreSQL Adapter Implementation

- [x] 3.1 Implement parseType() to handle ENUM types
- [x] 3.2 Implement parseIndex() to handle CREATE INDEX statements
- [x] 3.3 Update parse() to include customTypes and indexes in IR

## 4. SQL Server Adapter Implementation

- [x] 4.1 Implement parseType() to handle alias types
- [x] 4.2 Implement parseIndex() for SQL Server syntax

## 5. Other Database Adapters

- [x] 5.1 Implement parseType() for MySQL/MariaDB (basic support)
- [x] 5.2 Implement parseType() for Oracle (basic support)
- [x] 5.3 Implement parseType() for SQLite (generic/unknown kind)
- [x] 5.4 Implement parseIndex() for all remaining adapters

## 6. Table Renderer Updates

- [x] 6.1 Update detail mode rendering to show index names
- [x] 6.2 Update detail mode to show custom type usage
- [x] 6.3 Add secondary line for type values (ENUM) or base type (alias)

## 7. Testing

- [x] 7.1 Create test with full-postgres-schema.sql
- [x] 7.2 Verify indexes are linked to columns
- [x] 7.3 Verify detail layout shows type/index info
- [x] 7.4 Verify existing tests still pass