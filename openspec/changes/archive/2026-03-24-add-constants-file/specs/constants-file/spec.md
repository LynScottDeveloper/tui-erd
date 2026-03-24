## ADDED Requirements

### Requirement: Constants file exists with app metadata
The application SHALL have a `src/constants.ts` file that exports app metadata constants including name, version, author, and description.

#### Scenario: Constants file exports app name
- **WHEN** the application imports APP_NAME from constants.ts
- **THEN** it returns "tui-erd"

#### Scenario: Constants file exports app version
- **WHEN** the application imports APP_VERSION from constants.ts
- **THEN** it returns "1.0.0"

#### Scenario: Constants file exports app author
- **WHEN** the application imports APP_AUTHOR from constants.ts
- **THEN** it returns "Lyn Scott"

#### Scenario: Constants file exports app description
- **WHEN** the application imports APP_DESCRIPTION from constants.ts
- **THEN** it returns "Terminal ER Diagram Generator - Parse SQL schemas and render ERDs"

### Requirement: CLI uses constants for metadata display
The CLI SHALL use the constants from constants.ts when displaying help information and version.

#### Scenario: Help uses constants for description
- **WHEN** user runs `tui-erd --help`
- **THEN** the description displayed comes from APP_DESCRIPTION constant

#### Scenario: Help uses constants for version
- **WHEN** user runs `tui-erd --help`
- **THEN** the version displayed comes from APP_VERSION constant

#### Scenario: Help uses constants for author
- **WHEN** user runs `tui-erd --help`
- **THEN** the author displayed comes from APP_AUTHOR constant
