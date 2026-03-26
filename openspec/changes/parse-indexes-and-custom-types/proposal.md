## Why

The current parser only handles CREATE TABLE statements and ignores custom types (like PostgreSQL ENUM) and index definitions (CREATE INDEX). This means users lose important schema information when viewing their ERDs, especially in detail layout mode where index and type information should be displayed.

## What Changes

- Add support for parsing CREATE TYPE statements (ENUM, DOMAIN, etc.) across all database adapters
- Add support for parsing CREATE INDEX statements across all database adapters
- Extend the IR to include custom types and indexes
- Update detail layout renderer to display index and type information for columns

## Capabilities

### New Capabilities
- `parse-custom-types`: Parse CREATE TYPE statements to extract ENUM values and domain types
- `parse-indexes`: Parse CREATE INDEX statements to extract index definitions linked to tables/columns
- `detail-type-display`: Show custom type usage and indexes in detail layout mode

### Modified Capabilities
- (None - this adds new parsing capabilities)

## Impact

- Parser modules in `src/parser/` will be updated
- Types in `src/types/index.ts` will be extended
- Table renderer will be updated to show additional info in detail mode
- No breaking changes to existing functionality