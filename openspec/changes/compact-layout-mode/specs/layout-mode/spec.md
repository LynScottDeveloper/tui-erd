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
The layout engine SHALL support a `compact` mode that reduces spacing between tables without creating overlapping.

#### Scenario: Compact mode reduces horizontal spacing
- **WHEN** layout mode is `compact`
- **THEN** the horizontal spacing between tables SHALL be reduced compared to spaced mode

#### Scenario: Compact mode prevents overlapping
- **WHEN** layout mode is `compact`
- **THEN** tables SHALL NOT overlap regardless of how many tables are displayed
