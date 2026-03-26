## ADDED Requirements

### Requirement: Dark Theme (invert=false)
The system SHALL render diagrams using a dark theme by default with colored text on dark background.

#### Scenario: Default dark theme
- **WHEN** user runs `tui-erd -f schema.sql` without `--invert` flag
- **THEN** the system SHALL render with dark background colors and colored text

#### Scenario: Explicit dark theme (invert=false)
- **WHEN** user runs `tui-erd -f schema.sql --invert false`
- **THEN** the system SHALL render with dark theme (same as default)

### Requirement: Light Theme (invert=true)
The system SHALL render diagrams using a light theme with white background and black text when invert is set to true.

#### Scenario: Light theme enabled
- **WHEN** user runs `tui-erd -f schema.sql --invert true`
- **THEN** the system SHALL render with white background and black text for table borders and content

#### Scenario: Light theme with color enabled
- **WHEN** user runs `tui-erd -f schema.sql --invert true --color true`
- **THEN** the system SHALL render with white background, black table borders/text, but colored primary key and foreign key highlights

#### Scenario: Light theme with color disabled
- **WHEN** user runs `tui-erd -f schema.sql --invert true --color false`
- **THEN** the system SHALL render with white background and uncolored text (default terminal color) for all elements

### Requirement: Primary Key Highlight Colors
The system SHALL display primary key fields with distinct highlight colors in both dark and light modes.

#### Scenario: PK highlight in dark mode (invert=false)
- **WHEN** user runs `tui-erd -f schema.sql --invert false` and table has primary key columns
- **THEN** the PK column names SHALL be displayed in a colored highlight (green)

#### Scenario: PK highlight in light mode (invert=true)
- **WHEN** user runs `tui-erd -f schema.sql --invert true` and table has primary key columns
- **THEN** the PK column names SHALL be displayed in a colored highlight (green) to maintain visibility

### Requirement: Foreign Key Highlight Colors
The system SHALL display foreign key fields with distinct highlight colors in both dark and light modes.

#### Scenario: FK highlight in dark mode (invert=false)
- **WHEN** user runs `tui-erd -f schema.sql --invert false` and table has foreign key columns
- **THEN** the FK column names and references SHALL be displayed in a colored highlight (magenta)

#### Scenario: FK highlight in light mode (invert=true)
- **WHEN** user runs `tui-erd -f schema.sql --invert true` and table has foreign key columns
- **THEN** the FK column names and references SHALL be displayed in a colored highlight (magenta) to maintain visibility

### Requirement: Relationship Line Colors
The system SHALL maintain colored relationship lines in both modes to preserve semantic meaning.

#### Scenario: Relationship lines in dark mode (invert=false)
- **WHEN** user runs `tui-erd -f schema.sql --invert false` with relationships
- **THEN** the relationship lines SHALL be displayed in colored lines (magenta/red)

#### Scenario: Relationship lines in light mode (invert=true)
- **WHEN** user runs `tui-erd -f schema.sql --invert true` with relationships
- **THEN** the relationship lines SHALL maintain their colored appearance to preserve visual distinction

### Requirement: Color Disabled Mode
When colors are disabled, the system SHALL display all text in the default terminal color regardless of invert setting.

#### Scenario: Dark mode with colors disabled
- **WHEN** user runs `tui-erd -f schema.sql --invert false --color false`
- **THEN** all text SHALL be displayed in the default terminal color (no ANSI color codes)

#### Scenario: Light mode with colors disabled
- **WHEN** user runs `tui-erd -f schema.sql --invert true --color false`
- **THEN** all text SHALL be displayed in the default terminal color (no ANSI color codes), same as dark mode with colors disabled