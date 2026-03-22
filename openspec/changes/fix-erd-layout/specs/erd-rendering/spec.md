## MODIFIED Requirements

### Requirement: ASCII ERD rendering
The system SHALL render Entity-Relationship diagrams using ASCII/Unicode box-drawing characters in the terminal.

#### Scenario: Render perfectly rectangular table boxes
- **WHEN** rendering a table with columns
- **THEN** the system SHALL display a bordered box using ASCII characters (+,-,|) where all rows have equal width

#### Scenario: Add spacing between tables
- **WHEN** rendering multiple tables
- **THEN** there SHALL be at least 4 spaces between adjacent tables horizontally

#### Scenario: Draw relationship lines between related tables
- **WHEN** tables have foreign key relationships
- **THEN** the system SHALL draw connecting lines from the source column to the target table using |, -, + characters

#### Scenario: Relationship lines do not overwrite table content
- **WHEN** drawing relationship lines
- **THEN** lines SHALL be placed only in empty spaces, not overwriting table boxes or column content
