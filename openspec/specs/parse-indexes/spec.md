# parse-indexes Specification

## Purpose
TBD - created by archiving change parse-indexes-and-custom-types. Update Purpose after archive.
## Requirements
### Requirement: Parse basic CREATE INDEX statements
The system SHALL parse CREATE INDEX statements and store index definitions with table and column references.

#### Scenario: Parse simple index
- **WHEN** SQL contains "CREATE INDEX idx_users_email ON users(email);"
- **THEN** IR SHALL contain an index with name "idx_users_email", table "users", and columns ["email"]

#### Scenario: Parse multi-column index
- **WHEN** SQL contains "CREATE INDEX idx_posts_published ON posts(is_published, published_at);"
- **THEN** IR SHALL contain an index with name "idx_posts_published", table "posts", and columns ["is_published", "published_at"]

#### Scenario: Parse unique index
- **WHEN** SQL contains "CREATE UNIQUE INDEX idx_users_email ON users(email);"
- **THEN** IR SHALL contain an index with unique: true

### Requirement: Link indexes to table columns
The system SHALL update column metadata in tables to reference their indexes.

#### Scenario: Update column with index
- **WHEN** index "idx_users_email" is parsed for table "users" on column "email"
- **THEN** the column "email" in the table SHALL have indexed: true and indexName: "idx_users_email"

### Requirement: Parse IF NOT EXISTS indexes
The system SHALL handle CREATE INDEX IF NOT EXISTS syntax without errors.

#### Scenario: Parse conditional index
- **WHEN** SQL contains "CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);"
- **THEN** IR SHALL contain the index (same as regular index parsing)

