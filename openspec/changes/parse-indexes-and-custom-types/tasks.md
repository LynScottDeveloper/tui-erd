## 1. Type System Updates

- [ ] 1.1 Add TypeDefinition interface to src/types/index.ts
- [ ] 1.2 Add IndexDefinition interface to src/types/index.ts
- [ ] 1.3 Add customTypes and indexes to IR interface in src/types/index.ts

## 2. Base Parser Updates

- [ ] 2.1 Add extractTypeStatements() method to base parser
- [ ] 2.2 Add parseType() abstract method for adapters
- [ ] 2.3 Add extractIndexStatements() method to base parser
- [ ] 2.4 Add parseIndex() method to base parser

## 3. PostgreSQL Adapter Implementation

- [ ] 3.1 Implement parseType() to handle ENUM types
- [ ] 3.2 Implement parseIndex() to handle CREATE INDEX statements
- [ ] 3.3 Update parse() to include customTypes and indexes in IR

## 4. SQL Server Adapter Implementation

- [ ] 4.1 Implement parseType() to handle alias types
- [ ] 4.2 Implement parseIndex() for SQL Server syntax

## 5. Other Database Adapters

- [ ] 5.1 Implement parseType() for MySQL/MariaDB (basic support)
- [ ] 5.2 Implement parseType() for Oracle (basic support)
- [ ] 5.3 Implement parseType() for SQLite (generic/unknown kind)
- [ ] 5.4 Implement parseIndex() for all remaining adapters

## 6. Table Renderer Updates

- [ ] 6.1 Update detail mode rendering to show index names
- [ ] 6.2 Update detail mode to show custom type usage
- [ ] 6.3 Add secondary line for type values (ENUM) or base type (alias)

## 7. Testing

- [ ] 7.1 Create test with full-postgres-schema.sql
- [ ] 7.2 Verify indexes are linked to columns
- [ ] 7.3 Verify detail layout shows type/index info
- [ ] 7.4 Verify existing tests still pass