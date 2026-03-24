## ADDED Requirements

### Requirement: Parser factory creates appropriate adapter
The factory SHALL return the correct database adapter based on the specified database type.

#### Scenario: Create SQLite adapter
- **WHEN** calling `ParserFactory.create('sqlite')`
- **THEN** returns a SqliteAdapter instance

#### Scenario: Create MySQL adapter
- **WHEN** calling `ParserFactory.create('mysql')`
- **THEN** returns a MysqlAdapter instance

#### Scenario: Create PostgreSQL adapter
- **WHEN** calling `ParserFactory.create('postgres')`
- **THEN** returns a PostgresAdapter instance

#### Scenario: Create Oracle adapter
- **WHEN** calling `ParserFactory.create('oracle')`
- **THEN** returns an OracleAdapter instance

#### Scenario: Create SQL Server adapter
- **WHEN** calling `ParserFactory.create('sqlserver')`
- **THEN** returns a SqlserverAdapter instance

#### Scenario: Create MariaDB adapter
- **WHEN** calling `ParserFactory.create('mariadb')`
- **THEN** returns a MariadbAdapter instance

### Requirement: Parser factory supports auto-detection
The factory SHALL detect the database type from SQL content when type is not explicitly specified.

#### Scenario: Detect PostgreSQL by SERIAL
- **WHEN** calling `ParserFactory.detect('CREATE TABLE t (id SERIAL PRIMARY KEY)')`
- **THEN** returns PostgresAdapter

#### Scenario: Detect MySQL by AUTO_INCREMENT
- **WHEN** calling `ParserFactory.detect('CREATE TABLE t (id INT AUTO_INCREMENT PRIMARY KEY)')`
- **THEN** returns MysqlAdapter (or MariadbAdapter)

#### Scenario: Detect Oracle by VARCHAR2
- **WHEN** calling `ParserFactory.detect('CREATE TABLE t (id NUMBER PRIMARY KEY, name VARCHAR2(100))')`
- **THEN** returns OracleAdapter

#### Scenario: Detect SQL Server by IDENTITY
- **WHEN** calling `ParserFactory.detect('CREATE TABLE t (id INT IDENTITY(1,1) PRIMARY KEY)')`
- **THEN** returns SqlserverAdapter

#### Scenario: Default to SQLite for unknown
- **WHEN** calling `ParserFactory.detect('CREATE TABLE t (id INTEGER PRIMARY KEY)')`
- **THEN** returns SqliteAdapter (default)

### Requirement: Backward compatibility with existing API
The existing `parseSql()` function SHALL continue to work without modification.

#### Scenario: parseSql function uses default adapter
- **WHEN** calling `parseSql('CREATE TABLE t (id INTEGER PRIMARY KEY)')`
- **THEN** returns IR (same as before)

#### Scenario: parseSql accepts dbType option
- **WHEN** calling `parseSql(sqlContent, { dbType: 'postgres' })`
- **THEN** uses PostgresAdapter to parse the SQL

### Requirement: Factory provides consistent interface
All adapters SHALL implement a common interface with `parse()` method.

#### Scenario: All adapters return IR
- **WHEN** calling `adapter.parse(sqlContent)` on any adapter
- **THEN** returns object with `tables` array containing Table objects
