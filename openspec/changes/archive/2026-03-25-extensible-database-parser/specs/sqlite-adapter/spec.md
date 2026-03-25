## ADDED Requirements

### Requirement: SQLite adapter parses SQLite SQL syntax
The parser SHALL accept SQLite-flavored CREATE TABLE statements and produce equivalent IR (Intermediate Representation) with tables, columns, primary keys, and foreign keys.

#### Scenario: Basic table creation
- **WHEN** parsing `CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);`
- **THEN** returns IR with table named "users" containing columns: id (INTEGER), name (TEXT), and primary key "id"

#### Scenario: Table with foreign key
- **WHEN** parsing `CREATE TABLE posts (id INTEGER PRIMARY KEY, user_id INTEGER REFERENCES users(id));`
- **THEN** returns IR with foreign key relationship from posts.user_id to users.id

#### Scenario: Table with multiple columns
- **WHEN** parsing `CREATE TABLE orders (id INTEGER PRIMARY KEY, product_name TEXT, quantity INTEGER, price REAL);`
- **THEN** returns IR with all four columns with correct types

#### Scenario: IF NOT EXISTS clause
- **WHEN** parsing `CREATE TABLE IF NOT EXISTS config (key TEXT PRIMARY KEY, value TEXT);`
- **THEN** returns IR with table "config" (same as without IF NOT EXISTS)

#### Scenario: Composite primary key
- **WHEN** parsing `CREATE TABLE user_roles (user_id INTEGER, role_id INTEGER, PRIMARY KEY (user_id, role_id));`
- **THEN** returns IR with primary key "user_id" (first column)

### Requirement: SQLite adapter handles common SQLite data types
The parser SHALL recognize and preserve SQLite's common data types: INTEGER, REAL, TEXT, BLOB, NULL.

#### Scenario: All SQLite types
- **WHEN** parsing CREATE TABLE with all SQLite types
- **THEN** column types are preserved as uppercase: INTEGER, REAL, TEXT, BLOB

### Requirement: SQLite adapter extracts constraints
The parser SHALL extract PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, and CHECK constraints from table definitions.

#### Scenario: NOT NULL constraint
- **WHEN** parsing `CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT NOT NULL);`
- **THEN** column "name" is marked as NOT NULL in the IR

#### Scenario: UNIQUE constraint
- **WHEN** parsing `CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT UNIQUE);`
- **THEN** column "email" has UNIQUE constraint
