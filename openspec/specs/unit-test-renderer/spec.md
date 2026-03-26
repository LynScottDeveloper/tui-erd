# unit-test-renderer Specification

## Purpose
TBD - created by archiving change add-unit-test-coverage. Update Purpose after archive.
## Requirements
### Requirement: ERD rendering
The system SHALL render tables and relationships to terminal output.

#### Scenario: Empty tables returns message
- **WHEN** render() is called with empty tables array
- **THEN** it SHALL return "No tables found in schema."

#### Scenario: Render single table
- **WHEN** render() is called with one table and its position
- **THEN** output SHALL contain the table name and columns

#### Scenario: Render multiple tables with positions
- **WHEN** render() is called with tables and positions map
- **THEN** output SHALL contain all tables in correct positions

### Requirement: Stats display
The system SHALL calculate and display schema statistics.

#### Scenario: Calculate correct stats
- **WHEN** calculateStats() is called with tables
- **THEN** it SHALL return object with tables, relationships, columns counts

#### Scenario: Format stats output
- **WHEN** formatStats() is called with stats object
- **THEN** it SHALL return formatted string with all values

### Requirement: Debug ruler generation
The system SHALL generate debug ruler for layout visualization.

#### Scenario: Generate ruler with correct length
- **WHEN** generateDebugRuler(100) is called
- **THEN** output SHALL be 100 characters long

#### Scenario: Ruler marks tens
- **WHEN** generateDebugRuler(30) is called
- **THEN** characters at positions 9, 19, 29 SHALL be digits

### Requirement: Color application
The system SHALL apply ANSI color codes when enabled.

#### Scenario: Apply colors to PK
- **WHEN** color enabled and table has primary key
- **THEN** output SHALL contain PK color codes

#### Scenario: Apply colors to FK
- **WHEN** color enabled and table has foreign key
- **THEN** output SHALL contain FK color codes

### Requirement: Line rendering
The system SHALL draw lines between related tables.

#### Scenario: Draw relationship line
- **WHEN** LineRenderer processes tables with FK relationship
- **THEN** relationship map SHALL contain line positions

