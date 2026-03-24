## ADDED Requirements

### Requirement: CLI action dispatcher exists
The system SHALL provide an action dispatcher in src/cli/actions/index.ts that selects and executes the appropriate action based on parsed options.

#### Scenario: Help action is dispatched
- **WHEN** help flags (-h, --help, /?) are present
- **THEN** the help action is executed

#### Scenario: Render action is dispatched
- **WHEN** no help flags and valid file option provided
- **THEN** the render action is executed

### Requirement: CLI parser handles ALL options
The CLI parser SHALL handle ALL command-line options/params including -f, --file, -t, --type, -c, --color, -s, --stats, --theme, --max-width, --layout, -h, --help, /?.

#### Scenario: Parser handles file option
- **WHEN** parser parses -f or --file option
- **THEN** it returns the file path in parsed options

#### Scenario: Parser handles type option
- **WHEN** parser parses -t or --type option
- **THEN** it returns the database type in parsed options

#### Scenario: Parser handles color option
- **WHEN** parser parses -c or --color option
- **THEN** it returns the color setting in parsed options

#### Scenario: Parser handles stats option
- **WHEN** parser parses -s or --stats option
- **THEN** it returns the stats setting in parsed options

#### Scenario: Parser handles theme option
- **WHEN** parser parses --theme option
- **THEN** it returns the theme in parsed options

#### Scenario: Parser handles max-width option
- **WHEN** parser parses --max-width option
- **THEN** it returns the max width in parsed options

#### Scenario: Parser handles layout option
- **WHEN** parser parses --layout option
- **THEN** it returns the layout type in parsed options

### Requirement: Action interface is consistent
All actions SHALL follow a common interface pattern with execute method.

#### Scenario: Help action follows interface
- **WHEN** help action is created
- **THEN** it exports an execute function that takes options and displays help

#### Scenario: Render action follows interface
- **WHEN** render action is created
- **THEN** it exports an execute function that takes options and renders ERD

#### Scenario: Option-specific actions follow interface
- **WHEN** type, color, stats, theme, max-width, or layout actions are created
- **THEN** each exports an execute function following the same interface

### Requirement: Main function dispatches to actions
The main() function in src/index.ts SHALL only parse options and dispatch to actions, containing no business logic.

#### Scenario: Main function is clean
- **WHEN** main() is called
- **THEN** it delegates to action dispatcher
- **AND** contains no file reading, SQL parsing, or rendering logic
