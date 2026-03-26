## MODIFIED Requirements

### Requirement: Cell Dimensions
**Updated Text:** Each table cell SHALL be sized to fit the largest table plus 2-character/line padding. Each spacing cell SHALL be at least 5 characters wide and 3 rows tall, but CAN shrink to 1 character/1 line minimum clearance from adjacent tables.

#### Scenario: Large table in cell
- **WHEN** a table has many fields
- **THEN** the table cell expands to accommodate the table width

#### Scenario: Spacing cell minimum
- **WHEN** all tables are small
- **THEN** spacing cells maintain minimum 5x3 dimensions

### Requirement: Spacing row minimum clearance
Spacing rows SHALL maintain at least 1-line clearance from tables in adjacent rows.

#### Scenario: Spacing row above table
- **WHEN** a spacing row is positioned above a table row
- **THEN** there SHALL be at least 1 line between the bottom of the spacing content and the top of the table

#### Scenario: Spacing row below table
- **WHEN** a spacing row is positioned below a table row
- **THEN** there SHALL be at least 1 line between the bottom of the table and the top of the spacing content

### Requirement: Spacing column minimum clearance
Spacing columns SHALL maintain at least 1-character clearance from tables in adjacent columns, EXCEPT for PK/FK relationship lines which MAY extend through spacing columns to touch tables.

#### Scenario: Spacing column left of table
- **WHEN** a spacing column is positioned to the left of a table column
- **THEN** there SHALL be at least 1 character between the right of spacing content and the left of the table

#### Scenario: Spacing column right of table
- **WHEN** a spacing column is positioned to the right of a table column
- **THEN** there SHALL be at least 1 character between the left of spacing content and the right of the table

#### Scenario: PK/FK line touches table
- **WHEN** a primary key or foreign key line routes through a spacing column
- **THEN** the line MAY extend to touch the table boundary without maintaining clearance

### Requirement: Spaced layout mode boundaries
In spaced layout mode, the first column's table SHALL start at position 0, and the last column's table SHALL end at max-width.

#### Scenario: First column at zero
- **WHEN** layout mode is spaced and there are multiple columns
- **THEN** the first column's table SHALL begin at x-position 0

#### Scenario: Last column at max-width
- **WHEN** layout mode is spaced and there are multiple columns
- **THEN** the last column's table SHALL end at x-position equal to max-width

#### Scenario: Spacing columns spread to fill
- **WHEN** layout mode is spaced and there is unused horizontal space
- **THEN** spacing columns SHALL expand proportionally to fill the available space

### Requirement: Compact mode padding
In compact layout mode, the diagram SHALL have left and right padding.

#### Scenario: Compact mode horizontal padding
- **WHEN** layout mode is compact
- **THEN** there SHALL be 2 characters of padding on the left and 2 characters of padding on the right