# parse-custom-types Specification

## Purpose
TBD - created by archiving change parse-indexes-and-custom-types. Update Purpose after archive.
## Requirements
### Requirement: Parse PostgreSQL ENUM types
The system SHALL parse CREATE TYPE statements defining ENUM types and store their values.

#### Scenario: Parse ENUM with values
- **WHEN** SQL contains "CREATE TYPE user_status AS ENUM ('active', 'inactive', 'banned');"
- **THEN** IR SHALL contain a type with name "user_status", kind "enum", and values ["active", "inactive", "banned"]

#### Scenario: Multiple ENUM types
- **WHEN** SQL contains multiple CREATE TYPE statements
- **THEN** IR SHALL contain all parsed types

### Requirement: Parse SQL Server alias types
The system SHALL parse CREATE TYPE statements for SQL Server user-defined types.

#### Scenario: Parse SQL Server type
- **WHEN** SQL contains "CREATE TYPE dbo.Phone FROM VARCHAR(20);"
- **THEN** IR SHALL contain a type with name "Phone", kind "alias", and baseType "VARCHAR(20)"

### Requirement: Generic type handling for unsupported databases
The system SHALL store type name without parsing details for databases that don't support custom types.

#### Scenario: Store unknown type as generic
- **WHEN** SQLite parser encounters CREATE TYPE (not supported)
- **THEN** type SHALL be stored with kind "unknown" and name only

