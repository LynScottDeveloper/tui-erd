## MODIFIED Requirements

### Requirement: Relationship line routing
The system SHALL draw relationship lines from PK column position to FK column position.

#### Scenario: Connect PK to FK column rows
- **WHEN** rendering a foreign key relationship
- **THEN** the line SHALL start at the PK column row of the referenced table and end at the FK column row of the source table

#### Scenario: Display FK label on relationship
- **WHEN** drawing a relationship line
- **THEN** the system SHALL display the FK column name as a label on the connecting line
