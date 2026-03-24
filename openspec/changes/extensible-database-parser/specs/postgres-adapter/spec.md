## ADDED Requirements

### Requirement: PostgreSQL adapter parses PostgreSQL SQL syntax
The parser SHALL accept PostgreSQL-flavored CREATE TABLE statements and produce equivalent IR.

#### Scenario: SERIAL pseudo-type
- **WHEN** parsing `CREATE TABLE users (id SERIAL PRIMARY KEY, name TEXT);`
- **THEN** returns IR with table "users", column "id" with type "INTEGER" (SERIAL resolved to INTEGER), primary key "id"

#### Scenario: BIGSERIAL and SMALLSERIAL
- **WHEN** parsing `CREATE TABLE big_table (id BIGSERIAL PRIMARY KEY);`
- **THEN** column type is "BIGINT"

#### Scenario: UUID type
- **WHEN** parsing `CREATE TABLE sessions (id UUID PRIMARY KEY, token TEXT);`
- **THEN** column type is "UUID"

#### Scenario: JSON and JSONB types
- **WHEN** parsing `CREATE TABLE configs (id SERIAL PRIMARY KEY, data JSON, metadata JSONB);`
- **THEN** columns have types "JSON" and "JSONB"

#### Scenario: Schema-qualified table names
- **WHEN** parsing `CREATE TABLE public.users (id SERIAL PRIMARY KEY, name TEXT);`
- **THEN** returns IR with table "users" (schema prefix stripped by default)

#### Scenario: Schema-qualified foreign keys
- **WHEN** parsing `CREATE TABLE posts (id SERIAL PRIMARY KEY, user_id INTEGER REFERENCES public.users(id));`
- **THEN** returns IR with foreign key to table "users"

### Requirement: PostgreSQL adapter handles PostgreSQL-specific types
The parser SHALL recognize: SERIAL, BIGSERIAL, SMALLSERIAL, UUID, JSON, JSONB, ARRAY types, INET, CIDR, MACADDR, etc.

#### Scenario: ARRAY type
- **WHEN** parsing `CREATE TABLE tags (id SERIAL PRIMARY KEY, values TEXT[]);`
- **THEN** column type is "TEXT[]"

#### Scenario: INET type
- **WHEN** parsing `CREATE TABLE connections (id SERIAL PRIMARY KEY, ip INET);`
- **THEN** column type is "INET"

### Requirement: PostgreSQL adapter extracts constraints
The parser SHALL extract PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, DEFAULT, CHECK, and EXCLUDE constraints.

#### Scenario: CHECK constraint
- **WHEN** parsing `CREATE TABLE items (id SERIAL PRIMARY KEY, quantity INTEGER CHECK (quantity > 0));`
- **THEN** returns IR with CHECK constraint

#### Scenario: Multiple constraints
- **WHEN** parsing `CREATE TABLE users (id SERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL);`
- **THEN** returns IR with primary key, UNIQUE, and NOT NULL
