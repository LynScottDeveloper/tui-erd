## ADDED Requirements

### Requirement: MariaDB adapter parses MariaDB SQL syntax
The parser SHALL accept MariaDB-flavored CREATE TABLE statements and produce equivalent IR. MariaDB is highly compatible with MySQL but has some differences.

#### Scenario: AUTO_INCREMENT with ENGINE
- **WHEN** parsing `CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255)) ENGINE=InnoDB;`
- **THEN** returns IR with table "users", column "id" with type "INT", primary key "id"

#### Scenario: ENUM and SET (same as MySQL)
- **WHEN** parsing `CREATE TABLE status (id INT PRIMARY KEY, status ENUM('active', 'pending'));`
- **THEN** column type is "ENUM('active','pending')"

#### Scenario: JSON type (MariaDB 10.2+)
- **WHEN** parsing `CREATE TABLE configs (id INT PRIMARY KEY, data JSON);`
- **THEN** column type is "JSON"

#### Scenario: Generated columns
- **WHEN** parsing `CREATE TABLE products (id INT PRIMARY KEY, price DECIMAL(10,2), total_price DECIMAL(10,2) AS (price * 1.1));`
- **THEN** returns IR with both columns, "total_price" marked as generated

#### Scenario: Virtual columns
- **WHEN** parsing `CREATE TABLE calc (id INT PRIMARY KEY, x INT, y INT AS (x + 1) VIRTUAL);`
- **THEN** column "y" is marked as VIRTUAL

### Requirement: MariaDB adapter handles MariaDB-specific types
The parser SHALL recognize: all MySQL types plus JSON, GIS types, etc.

#### Scenario: DOUBLE PRECISION
- **WHEN** parsing `CREATE TABLE measurements (id INT PRIMARY KEY, value DOUBLE PRECISION);`
- **THEN** column type is "DOUBLE PRECISION"

#### Scenario: UUID type (MariaDB 10.7+)
- **WHEN** parsing `CREATE TABLE tokens (id INT PRIMARY KEY, token UUID);`
- **THEN** column type is "UUID"

### Requirement: MariaDB adapter extracts constraints
The parser SHALL extract PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, DEFAULT, AUTO_INCREMENT, CHECK, and generated column specifications.

#### Scenario: CHECK constraint (MariaDB 10.2+)
- **WHEN** parsing `CREATE TABLE items (id INT PRIMARY KEY, quantity INT CHECK (quantity >= 0));`
- **THEN** returns IR with CHECK constraint

#### Scenario: Storage engine specification
- **WHEN** parsing `CREATE TABLE innodb_table (id INT PRIMARY KEY) ENGINE=InnoDB;`
- **THEN** returns IR with table (ENGINE stored in metadata)
