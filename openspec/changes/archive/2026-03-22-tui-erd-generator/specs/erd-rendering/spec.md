## ADDED Requirements

### Requirement: ASCII ERD rendering
The system SHALL render Entity-Relationship diagrams using ASCII/Unicode box-drawing characters in the terminal.

#### Scenario: Render table as bordered box
- **WHEN** rendering a table with columns
- **THEN** the system SHALL display a bordered box using Unicode box-drawing characters (┌─┐│└─┘) containing the table name header and column listings

#### Scenario: Highlight primary key columns
- **WHEN** rendering a column that is a primary key
- **THEN** the system SHALL prefix the column name with an asterisk (*) character

#### Scenario: Highlight foreign key columns
- **WHEN** rendering a column that is a foreign key
- **THEN** the system SHALL apply a distinct color (if colors enabled) or notation to indicate foreign key status

#### Scenario: Draw relationship lines between tables
- **WHEN** tables have foreign key relationships
- **THEN** the system SHALL draw connecting lines from the source table to the referenced table using ASCII characters (| or -)

#### Scenario: Respect configured width constraint
- **WHEN** rendering tables
- **THEN** no table box SHALL exceed the configured maxWidth (default 80 columns)

#### Scenario: Render with colors disabled
- **WHEN** the --color off flag is provided
- **THEN** the system SHALL render output without any color codes, using only ASCII/Unicode characters and notation (e.g., asterisk for primary keys)

### Requirement: Table box format
Each table SHALL be rendered in the following format:
```
+-------------------+
| TABLE_NAME        |
|-------------------|
| * id              |  <- Primary key with asterisk
|   name            |  <- Regular column
|   email           |
|   user_id (FK)    |  <- Foreign key with (FK) notation
+-------------------+
```

### Requirement: Relationship line notation
Foreign key relationships SHALL be rendered with connecting lines using vertical (|) and horizontal (-) characters, with arrows (v, ^) or labels to indicate direction.
