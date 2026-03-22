## ADDED Requirements

### Requirement: CLI command interface
The system SHALL provide a CLI command `tui-erd` that accepts the following flags.

#### Scenario: --file flag for SQL input
- **WHEN** user provides `--file <path>` flag
- **THEN** the system SHALL read and parse the SQL file at the specified path

#### Scenario: --type flag for database type
- **WHEN** user provides `--type <dbtype>` flag
- **THEN** the system SHALL use the specified database type for parsing (initially only `sqlite` is supported)

#### Scenario: --color flag for color toggle
- **WHEN** user provides `--color on` or `--color off`
- **THEN** the system SHALL enable or disable colored output respectively

#### Scenario: --theme flag for color scheme
- **WHEN** user provides `--theme <theme>` flag
- **THEN** the system SHALL apply the specified theme (e.g., "dark", "light")

#### Scenario: --max-width flag for width constraint
- **WHEN** user provides `--max-width <columns>` flag
- **THEN** the system SHALL use the specified value instead of the default 80 columns

#### Scenario: --help flag displays usage
- **WHEN** user provides `--help` or `-h` flag
- **THEN** the system SHALL display usage information and exit

### Requirement: Error messages
The system SHALL display meaningful error messages for:
- Missing required --file flag
- Unsupported --type value
- Invalid config file format
- Missing input file
- SQL parsing errors

### Requirement: CLI flag validation
The system SHALL validate all CLI flags and emit appropriate errors with guidance when invalid values are provided.
