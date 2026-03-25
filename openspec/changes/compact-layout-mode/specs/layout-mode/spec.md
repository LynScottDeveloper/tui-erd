## ADDED Requirements

### Requirement: Spaced layout mode
The layout engine SHALL support a `spaced` mode that renders the diagram using the full terminal width without horizontal padding.

#### Scenario: Spaced mode uses full width
- **WHEN** layout mode is `spaced`
- **THEN** the diagram SHALL start at column 0 and end at maxWidth column

#### Scenario: Spaced mode no horizontal padding
- **WHEN** layout mode is `spaced`
- **THEN** there SHALL be no extra horizontal padding beyond spacing between tables

### Requirement: Compact layout mode
The layout engine SHALL support a `compact` mode that uses smaller spacing cells between tables without creating overlapping, and adds horizontal padding only if there's room after placing all tables.

#### Scenario: Compact mode reduces spacing cells
- **WHEN** layout mode is `compact`
- **THEN** the spacing cells between tables SHALL be smaller compared to spaced mode

#### Scenario: Compact mode adds padding when room available
- **WHEN** layout mode is `compact` and there is remaining horizontal space after placing all tables
- **THEN** the system SHALL add horizontal padding evenly distributed

#### Scenario: Compact mode prevents overlapping
- **WHEN** layout mode is `compact`
- **THEN** tables SHALL NOT overlap regardless of how many tables are displayed
