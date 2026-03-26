## MODIFIED Requirements

### Requirement: Random layout CLI option
The CLI SHALL support a `--random` / `-r` flag to control layout randomization behavior.

#### Scenario: Default random behavior
- **WHEN** user runs `tui-erd -f schema.sql` without `--random` flag
- **THEN** the system SHALL test multiple random layouts and select the best one

#### Scenario: Disable random layout
- **WHEN** user runs `tui-erd -f schema.sql --random=false` or `tui-erd -f schema.sql -r false`
- **THEN** the system SHALL render tables in the original order from the SQL file

#### Scenario: Explicit enable random layout
- **WHEN** user runs `tui-erd -f schema.sql --random=true` or `tui-erd -f schema.sql -r true`
- **THEN** the system SHALL behave the same as default (test random layouts, select best)

#### Scenario: Help shows random option
- **WHEN** user runs `tui-erd --help`
- **THEN** the help output SHALL display the `--random` / `-r` option with description

### Requirement: Layout mode CLI option
The CLI SHALL support a `--layout` flag to control the layout spacing mode.

#### Scenario: Default spaced layout
- **WHEN** user runs `tui-erd -f schema.sql` without `--layout` flag
- **THEN** the system SHALL render the diagram using full width [0..maxWidth] with no horizontal padding

#### Scenario: Explicit spaced layout
- **WHEN** user runs `tui-erd -f schema.sql --layout=spaced`
- **THEN** the system SHALL render the diagram using full width [0..maxWidth] with no horizontal padding

#### Scenario: Compact layout mode
- **WHEN** user runs `tui-erd -f schema.sql --layout=compact`
- **THEN** the system SHALL render the diagram with reduced spacing between tables without overlapping

#### Scenario: Help shows layout option
- **WHEN** user runs `tui-erd --help`
- **THEN** the help output SHALL display the `--layout` option with `spaced` (default) and `compact` values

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

### Requirement: Invert colors CLI option
The CLI SHALL support a `-i, --invert` flag to invert the color scheme.

#### Scenario: Default dark theme
- **WHEN** user runs `tui-erd -f schema.sql` without `--invert` flag
- **THEN** the system SHALL render the diagram using the dark theme (colored text on dark background)

#### Scenario: Explicit dark theme (invert false)
- **WHEN** user runs `tui-erd -f schema.sql --invert false` or `tui-erd -f schema.sql -i false`
- **THEN** the system SHALL render with dark theme (same as default)

#### Scenario: Light theme (invert true)
- **WHEN** user runs `tui-erd -f schema.sql --invert true` or `tui-erd -f schema.sql -i true`
- **THEN** the system SHALL render with white background and black text for table content

#### Scenario: Help shows invert option
- **WHEN** user runs `tui-erd --help`
- **THEN** the help output SHALL display the `-i, --invert` option with `false` (default: dark) and `true` (light) values