## ADDED Requirements

### Requirement: SQL Server adapter parses T-SQL syntax
The parser SHALL accept SQL Server-flavored CREATE TABLE statements and produce equivalent IR.

#### Scenario: IDENTITY property
- **WHEN** parsing `CREATE TABLE users (id INT IDENTITY(1,1) PRIMARY KEY, name NVARCHAR(255));`
- **THEN** returns IR with table "users", column "id" with type "INT", primary key "id"

#### Scenario: NVARCHAR and NCHAR Unicode types
- **WHEN** parsing `CREATE TABLE multilingual (id INT PRIMARY KEY, name NVARCHAR(100), code NCHAR(10));`
- **THEN** columns have types "NVARCHAR(100)" and "NCHAR(10)"

#### Scenario: Schema-qualified names
- **WHEN** parsing `CREATE TABLE dbo.users (id INT PRIMARY KEY, name NVARCHAR(255));`
- **THEN** returns IR with table "users" (schema prefix stripped)

#### Scenario: datetime2 and other date types
- **WHEN** parsing `CREATE TABLE events (id INT PRIMARY KEY, event_time DATETIME2);`
- **THEN** column type is "DATETIME2"

#### Scenario: VARCHAR(MAX) and NVARCHAR(MAX)
- **WHEN** parsing `CREATE TABLE documents (id INT PRIMARY KEY, content VARCHAR(MAX));`
- **THEN** column type is "VARCHAR(MAX)"

### Requirement: SQL Server adapter handles SQL Server-specific types
The parser SHALL recognize: INT, BIGINT, SMALLINT, TINYINT, BIT, DECIMAL, MONEY, FLOAT, REAL, DATETIME, DATETIME2, DATETIMEOFFSET, DATE, TIME, NVARCHAR, NCHAR, TEXT, NTEXT, IMAGE, UNIQUEIDENTIFIER, etc.

#### Scenario: MONEY type
- **WHEN** parsing `CREATE TABLE products (id INT PRIMARY KEY, price MONEY);`
- **THEN** column type is "MONEY"

#### Scenario: UNIQUEIDENTIFIER
- **WHEN** parsing `CREATE TABLE sessions (id UNIQUEIDENTIFIER PRIMARY KEY);`
- **THEN** column type is "UNIQUEIDENTIFIER"

### Requirement: SQL Server adapter extracts constraints
The parser SHALL extract PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK, DEFAULT, and IDENTITY.

#### Scenario: FOREIGN KEY with constraint name
- **WHEN** parsing `CREATE TABLE orders (id INT PRIMARY KEY, user_id INT FOREIGN KEY REFERENCES users(id));`
- **THEN** returns IR with foreign key to "users"

#### Scenario: DEFAULT constraint
- **WHEN** parsing `CREATE TABLE logs (id INT PRIMARY KEY, level NVARCHAR(20) DEFAULT 'INFO');`
- **THEN** returns IR with DEFAULT constraint

#### Scenario: Multiple columns in primary key
- **WHEN** parsing `CREATE TABLE user_roles (user_id INT, role_id INT, PRIMARY KEY (user_id, role_id));`
- **THEN** returns IR with composite primary key (both columns)
