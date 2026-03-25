## ADDED Requirements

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
