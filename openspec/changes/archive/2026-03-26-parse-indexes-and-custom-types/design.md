## Context

The current parser in `src/parser/` handles CREATE TABLE statements and extracts columns, primary keys, and foreign keys. However, it ignores:
1. CREATE TYPE statements (PostgreSQL ENUM, etc.)
2. CREATE INDEX statements

The IR (Intermediate Representation) in `src/types/index.ts` only contains `tables: Table[]`. There's no place to store custom types or indexes.

## Goals / Non-Goals

**Goals:**
- Parse CREATE TYPE statements for PostgreSQL (ENUM, DOMAIN) and SQL Server (alias types)
- Parse CREATE INDEX statements for all supported databases
- Store parsed types and indexes in the IR
- Display type and index information in detail layout mode

**Non-Goals:**
- Parse all custom types (skip ARRAY, RANGE, DOMAIN variants for now)
- Parse partial indexes (WHERE clauses) - just parse the index columns
- Handle index types (UNIQUE, HASH, etc.) beyond basic parsing
- Add editing/creation of types or indexes

## Decisions

1. **Extend IR to include customTypes and indexes**: Add new properties to the IR interface for storing parsed custom types and indexes.

2. **Add TypeDefinition and IndexDefinition interfaces**: Define data structures for custom types (name, kind, values) and indexes (name, table, columns, unique).

3. **Parse indexes after tables**: Process CREATE INDEX statements after all tables are parsed, linking indexes to their corresponding tables by name.

4. **Database-specific type handling**:
   - PostgreSQL: ENUM types with VALUES
   - SQL Server: User-defined types (alias)
   - Others: Store type name without parsing details (generic approach)

5. **Display in detail layout**: Add index/type indicators to column lines in detail mode (e.g., "status user_status (idx: idx_users_status)").

## Risks / Trade-offs

- [Risk] Indexes may reference columns before table is parsed → Mitigation: Store indexes separately and link after all tables processed
- [Risk] Type references in columns may appear before type definition → Mitigation: Store types separately, resolve by name when rendering

## Open Questions

- Should indexes be linked to columns via indexName property? (Decision: Yes, add indexName to Column interface if not already there)