## ADDED Requirements

### Requirement: Render table box
The TableRenderer SHALL render a table as an ASCII box with borders.

#### Scenario: Basic table rendering
- **WHEN** rendering a table with name "users" and columns [id, username]
- **THEN** output is:
  ```
  +------------+
  | USERS      |
  +------------+
  | * id       |
  | username   |
  +------------+
  ```

### Requirement: Mark primary key
The TableRenderer SHALL mark the primary key column with a `*` prefix.

#### Scenario: PK marked with asterisk
- **WHEN** rendering table with primary key "id"
- **THEN** the "id" row shows "* id"

### Requirement: Mark foreign key
The TableRenderer SHALL mark foreign key columns with the `(FK)` suffix.

#### Scenario: FK marked with (FK)
- **WHEN** rendering table with foreign key "user_id"
- **THEN** the "user_id" row shows "user_id (FK)"

### Requirement: Calculate column width
The TableRenderer SHALL calculate width based on the longest column name (including FK suffix).

#### Scenario: Width accommodates FK suffix
- **WHEN** rendering table with column "user_id" and width calculated as 10
- **THEN** actual rendered width is at least 14 to fit "user_id (FK)"

### Requirement: Render at given coordinates
The TableRenderer SHALL render the table starting at the specified x, y coordinates.

#### Scenario: Custom position
- **WHEN** rendering table at position (10, 5)
- **THEN** the top-left corner of the table is at grid position (10, 5)
