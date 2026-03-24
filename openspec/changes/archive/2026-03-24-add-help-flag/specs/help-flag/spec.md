## ADDED Requirements

### Requirement: Help flag displays comprehensive information
The CLI SHALL display help information when the user provides the `-h`, `--help`, or `/?` flag, showing all available options with their descriptions.

#### Scenario: Help flag with short form
- **WHEN** user runs `tui-erd -h`
- **THEN** system displays help information with all options

#### Scenario: Help flag with long form
- **WHEN** user runs `tui-erd --help`
- **THEN** system displays help information with all options

#### Scenario: Help flag with Windows-style form
- **WHEN** user runs `tui-erd /?`
- **THEN** system displays help information with all options

### Requirement: Help display is exclusive
When help is triggered via any help flag, the CLI SHALL NOT process any other parameters and SHALL only display help information.

#### Scenario: Help with other flags is ignored
- **WHEN** user runs `tui-erd -h -f schema.sql`
- **THEN** system displays help information
- **AND** does NOT attempt to read the file `schema.sql`

#### Scenario: Help with conflicting flags is ignored
- **WHEN** user runs `tui-erd --help --file schema.sql --type postgres`
- **THEN** system displays help information
- **AND** does NOT process --file or --type options

### Requirement: Help displays app metadata
The help output SHALL include the application description, version number, and author information.

#### Scenario: Display app metadata in help
- **WHEN** user runs `tui-erd --help`
- **THEN** system displays description "Terminal ER Diagram Generator - Parse SQL schemas and render ERDs"
- **AND** displays version "1.0.0"
- **AND** displays author "Lyn Scott"

### Requirement: Help displays options in table format
The help output SHALL display all CLI options in a formatted table showing the short form, long form, and description for each option.

#### Scenario: Display options table
- **WHEN** user runs `tui-erd --help`
- **THEN** system displays options with:
  - Short version (e.g., `-f`)
  - Long version (e.g., `--file`)
  - Description of what the option does

### Requirement: Help displays usage example
The help output SHALL include a short example showing how to use the CLI.

#### Scenario: Display usage example
- **WHEN** user runs `tui-erd --help`
- **THEN** system displays example command showing basic usage
