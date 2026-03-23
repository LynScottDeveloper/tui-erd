## ADDED Requirements

### Requirement: Stats flag SHALL be accepted as CLI option
The system SHALL accept `-s` or `--stats` as a boolean flag to enable stats display.

#### Scenario: Stats flag enabled with -s
- **WHEN** `-s` flag is passed to the CLI
- **THEN** stats display SHALL be enabled

#### Scenario: Stats flag enabled with --stats
- **WHEN** `--stats` flag is passed to the CLI
- **THEN** stats display SHALL be enabled

#### Scenario: Stats flag enabled with --stats on
- **WHEN** `--stats on` is passed to the CLI
- **THEN** stats display SHALL be enabled

#### Scenario: Stats flag disabled with --stats off
- **WHEN** `--stats off` is passed to the CLI
- **THEN** stats display SHALL be disabled

#### Scenario: Stats flag defaults to off
- **WHEN** no stats flag is passed
- **THEN** stats display SHALL be disabled by default

### Requirement: Stats table SHALL show table count
The system SHALL display the number of tables in the schema.

#### Scenario: Table count displayed
- **WHEN** stats is enabled and schema has 4 tables
- **THEN** stats output SHALL include "Tables: 4"

### Requirement: Stats table SHALL show relationship count
The system SHALL display the number of foreign key relationships in the schema.

#### Scenario: Relationship count displayed
- **WHEN** stats is enabled and schema has 5 foreign keys
- **THEN** stats output SHALL include "Relationships: 5"

### Requirement: Stats table SHALL show database type
The system SHALL display the database type from the --type flag.

#### Scenario: Database type displayed
- **WHEN** stats is enabled with `--type sqlite`
- **THEN** stats output SHALL include "Database: sqlite"

### Requirement: Stats table SHALL show column count
The system SHALL display the total number of columns across all tables.

#### Scenario: Column count displayed
- **WHEN** stats is enabled and schema has 15 total columns
- **THEN** stats output SHALL include "Columns: 15"

### Requirement: Stats table SHALL be formatted as ASCII table
The stats SHALL be displayed in a formatted ASCII table with labels and values.

#### Scenario: Stats formatted as table
- **WHEN** stats is enabled
- **THEN** stats output SHALL be formatted as an ASCII table with borders