# unit-test-cli Specification

## Purpose
TBD - created by archiving change add-unit-test-coverage. Update Purpose after archive.
## Requirements
### Requirement: CLI parser returns correct options
The system SHALL parse command-line arguments and return a CLIOptions object with all specified values.

#### Scenario: Parse required file option
- **WHEN** CLI is invoked with `-f schema.sql`
- **THEN** returned options SHALL have `file: "schema.sql"`

#### Scenario: Parse optional type option
- **WHEN** CLI is invoked with `-f schema.sql -t postgres`
- **THEN** returned options SHALL have `type: "postgres"`

#### Scenario: Parse boolean flags
- **WHEN** CLI is invoked with `-f schema.sql --debug`
- **THEN** returned options SHALL have `debug: true`

#### Scenario: Default type is sqlite
- **WHEN** CLI is invoked with `-f schema.sql` without `-t`
- **THEN** returned options SHALL have `type: "sqlite"`

### Requirement: Help flag detection
The system SHALL detect when user requests help and return appropriate flag.

#### Scenario: Detect -h flag
- **WHEN** process.argv contains "-h"
- **THEN** hasHelpFlag() SHALL return true

#### Scenario: Detect --help flag
- **WHEN** process.argv contains "--help"
- **THEN** hasHelpFlag() SHALL return true

### Requirement: CLI actions are exported
The system SHALL export action functions for CLI execution.

#### Scenario: Actions module exports
- **WHEN** actions module is imported
- **THEN** it SHALL export runActions, helpAction, and renderAction

