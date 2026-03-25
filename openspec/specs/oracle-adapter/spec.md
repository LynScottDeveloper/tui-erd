## ADDED Requirements

### Requirement: Oracle adapter parses Oracle SQL syntax
The parser SHALL accept Oracle-flavored CREATE TABLE statements and produce equivalent IR.

#### Scenario: NUMBER type
- **WHEN** parsing `CREATE TABLE users (id NUMBER PRIMARY KEY, name VARCHAR2(255));`
- **THEN** returns IR with table "users", columns with types "NUMBER" and "VARCHAR2(255)"

#### Scenario: NUMBER with precision
- **WHEN** parsing `CREATE TABLE items (id NUMBER(10) PRIMARY KEY, price NUMBER(10,2));`
- **THEN** column types are "NUMBER(10)" and "NUMBER(10,2)"

#### Scenario: VARCHAR2 type
- **WHEN** parsing `CREATE TABLE products (id NUMBER PRIMARY KEY, name VARCHAR2(100));`
- **THEN** column "name" has type "VARCHAR2(100)"

#### Scenario: DATE and TIMESTAMP
- **WHEN** parsing `CREATE TABLE events (id NUMBER PRIMARY KEY, event_date DATE, event_time TIMESTAMP);`
- **THEN** columns have types "DATE" and "TIMESTAMP"

#### Scenario: CLOB and BLOB
- **WHEN** parsing `CREATE TABLE documents (id NUMBER PRIMARY KEY, content CLOB, binary_data BLOB);`
- **THEN** columns have types "CLOB" and "BLOB"

### Requirement: Oracle adapter handles Oracle-specific types
The parser SHALL recognize: NUMBER, NUMBER(p), NUMBER(p,s), VARCHAR2, NVARCHAR2, CHAR, NCHAR, DATE, TIMESTAMP, CLOB, BLOB, RAW, LONG RAW, etc.

#### Scenario: CHAR type
- **WHEN** parsing `CREATE TABLE codes (id NUMBER PRIMARY KEY, code CHAR(10));`
- **THEN** column type is "CHAR(10)"

#### Scenario: NVARCHAR2
- **WHEN** parsing `CREATE TABLE multilingual (id NUMBER PRIMARY KEY, name NVARCHAR2(100));`
- **THEN** column type is "NVARCHAR2(100)"

### Requirement: Oracle adapter extracts constraints
The parser SHALL extract PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK, and DEFAULT constraints.

#### Scenario: Inline REFERENCES
- **WHEN** parsing `CREATE TABLE orders (id NUMBER PRIMARY KEY, user_id NUMBER REFERENCES users(id));`
- **THEN** returns IR with foreign key to "users"

#### Scenario: Named constraints
- **WHEN** parsing `CREATE TABLE items (id NUMBER CONSTRAINT pk_items PRIMARY KEY, name VARCHAR2(255) CONSTRAINT nn_name NOT NULL);`
- **THEN** returns IR with primary key "id" and NOT NULL on "name"
