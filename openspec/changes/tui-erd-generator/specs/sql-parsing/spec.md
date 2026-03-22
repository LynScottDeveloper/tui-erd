## ADDED Requirements

### Requirement: SQL file parsing
The system SHALL parse SQLite SQL schema files and extract database structure information including tables, columns, primary keys, and foreign keys into a structured intermediate representation (IR).

#### Scenario: Parse valid SQLite schema with CREATE TABLE statements
- **WHEN** the parser receives a SQL file containing valid CREATE TABLE statements
- **THEN** it SHALL return an IR object containing an array of table objects with name, columns, primaryKey, and foreignKeys properties

#### Scenario: Extract table columns with data types
- **WHEN** the parser encounters a column definition with a data type
- **THEN** it SHALL include the column name and type in the IR output

#### Scenario: Identify primary key columns
- **WHEN** the parser encounters a PRIMARY KEY constraint (inline or separate)
- **THEN** it SHALL mark that column as the primary key in the IR

#### Scenario: Extract foreign key relationships
- **WHEN** the parser encounters a FOREIGN KEY constraint (inline REFERENCES or separate constraint)
- **THEN** it SHALL record the source column, referenced table, and referenced column

#### Scenario: Handle file not found error
- **WHEN** the specified SQL file does not exist
- **THEN** the system SHALL emit a meaningful error message indicating the file path was not found

#### Scenario: Handle invalid SQL syntax
- **WHEN** the parser encounters SQL syntax it cannot process
- **THEN** the system SHALL emit an error with the line number and nature of the parsing failure

### Requirement: Intermediate representation schema
The IR SHALL conform to the following JSON schema:
```json
{
  "tables": [
    {
      "name": "string",
      "columns": [
        {
          "name": "string",
          "type": "string"
        }
      ],
      "primaryKey": "string | null",
      "foreignKeys": [
        {
          "column": "string",
          "references": {
            "table": "string",
            "column": "string"
          }
        }
      ]
    }
  ]
}
```
