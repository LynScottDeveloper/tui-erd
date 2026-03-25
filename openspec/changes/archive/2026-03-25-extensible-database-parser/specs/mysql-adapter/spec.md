## ADDED Requirements

### Requirement: MySQL adapter parses MySQL SQL syntax
The parser SHALL accept MySQL-flavored CREATE TABLE statements and produce equivalent IR.

#### Scenario: Table with AUTO_INCREMENT
- **WHEN** parsing `CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255));`
- **THEN** returns IR with table "users", column "id" with type "INT", primary key "id"

#### Scenario: Backtick identifiers
- **WHEN** parsing `CREATE TABLE \`my-table\` (\`id\` INT PRIMARY KEY, \`name\` VARCHAR(255));`
- **THEN** returns IR with table "my-table" and columns with backticks stripped

#### Scenario: ENUM type
- **WHEN** parsing `CREATE TABLE status (id INT PRIMARY KEY, status ENUM('active', 'inactive'));`
- **THEN** returns IR with column "status" having type "ENUM('active','inactive')"

#### Scenario: SET type
- **WHEN** parsing `CREATE TABLE options (id INT PRIMARY KEY, tags SET('a', 'b', 'c'));`
- **THEN** returns IR with column "tags" having type "SET('a','b','c')"

#### Scenario: Table with inline foreign key
- **WHEN** parsing `CREATE TABLE posts (id INT PRIMARY KEY, user_id INT REFERENCES users(id));`
- **THEN** returns IR with foreign key from posts.user_id to users.id

### Requirement: MySQL adapter handles MySQL-specific column types
The parser SHALL recognize MySQL-specific types: TINYINT, SMALLINT, MEDIUMINT, BIGINT, DECIMAL, FLOAT, DOUBLE, CHAR, VARCHAR, TINYTEXT, TEXT, MEDIUMTEXT, LONGTEXT, etc.

#### Scenario: VARCHAR with length
- **WHEN** parsing `CREATE TABLE users (id INT PRIMARY KEY, name VARCHAR(100));`
- **THEN** column type is "VARCHAR(100)"

#### Scenario: TEXT types
- **WHEN** parsing `CREATE TABLE posts (id INT PRIMARY KEY, body TEXT);`
- **THEN** column type is "TEXT"

### Requirement: MySQL adapter extracts constraints
The parser SHALL extract PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, DEFAULT, and AUTO_INCREMENT.

#### Scenario: DEFAULT value
- **WHEN** parsing `CREATE TABLE items (id INT PRIMARY KEY, name VARCHAR(255) DEFAULT 'unknown');`
- **THEN** column "name" has DEFAULT constraint (stored in IR metadata)

#### Scenario: Multiple indexes
- **WHEN** parsing `CREATE TABLE items (id INT PRIMARY KEY, email VARCHAR(255), UNIQUE (email));`
- **THEN** returns IR with UNIQUE constraint on email
