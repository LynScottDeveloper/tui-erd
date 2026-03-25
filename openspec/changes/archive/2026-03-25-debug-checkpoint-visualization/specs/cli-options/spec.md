## MODIFIED Requirements

### Requirement: Debug mode CLI option
The CLI SHALL support a `-d, --debug` flag to enable debug visualization.

#### Scenario: Debug flag disabled
- **WHEN** user runs `tui-erd -f schema.sql` without `--debug` flag
- **THEN** the system SHALL render the diagram normally without debug markers

#### Scenario: Debug flag enabled
- **WHEN** user runs `tui-erd -f schema.sql --debug` or `tui-erd -f schema.sql -d`
- **THEN** the system SHALL draw a green '@' character at each checkpoint location

#### Scenario: Help shows debug option
- **WHEN** user runs `tui-erd --help`
- **THEN** the help output SHALL display the `-d, --debug` option

### Requirement: Checkpoint Debug Visualization
When debug mode is enabled, the system SHALL draw debug markers at checkpoint positions.

#### Scenario: Checkpoint markers visible
- **WHEN** debug mode is enabled
- **THEN** each checkpoint SHALL display a green '@' character at its position
