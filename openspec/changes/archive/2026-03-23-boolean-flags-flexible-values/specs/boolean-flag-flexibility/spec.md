## ADDED Requirements

### Requirement: Boolean flags SHALL accept multiple value formats
The system SHALL accept on, off, true, false, yes, no, 1, and 0 as valid boolean values for CLI flags.

#### Scenario: Accept 'on' value
- **WHEN** `--color on` is passed
- **THEN** color SHALL be enabled (true)

#### Scenario: Accept 'off' value
- **WHEN** `--color off` is passed
- **THEN** color SHALL be disabled (false)

#### Scenario: Accept 'true' value
- **WHEN** `--color true` is passed
- **THEN** color SHALL be enabled (true)

#### Scenario: Accept 'false' value
- **WHEN** `--color false` is passed
- **THEN** color SHALL be disabled (false)

#### Scenario: Accept 'yes' value
- **WHEN** `--color yes` is passed
- **THEN** color SHALL be enabled (true)

#### Scenario: Accept 'no' value
- **WHEN** `--color no` is passed
- **THEN** color SHALL be disabled (false)

#### Scenario: Accept '1' value
- **WHEN** `--color 1` is passed
- **THEN** color SHALL be enabled (true)

#### Scenario: Accept '0' value
- **WHEN** `--color 0` is passed
- **THEN** color SHALL be disabled (false)

#### Scenario: Case insensitive parsing
- **WHEN** `--color ON`, `--color True`, or `--color YES` is passed
- **THEN** color SHALL be enabled (true)

### Requirement: Boolean flags SHALL support shorthand flag format
The system SHALL support boolean flags without explicit value.

#### Scenario: Shorthand flag enables feature
- **WHEN** `-c` or `--color` is passed without value
- **THEN** color SHALL be enabled (true) by default

### Requirement: Boolean flags SHALL support equals syntax
The system SHALL support `--flag=value` format.

#### Scenario: Equals syntax with value
- **WHEN** `--color=true` or `--color=false` is passed
- **THEN** color SHALL be set accordingly