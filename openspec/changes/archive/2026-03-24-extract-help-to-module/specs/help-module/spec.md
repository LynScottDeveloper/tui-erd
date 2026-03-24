## ADDED Requirements

### Requirement: Help module exports showHelp function
The system SHALL provide a `src/utils/help.ts` module that exports a `showHelp()` function for displaying help information.

#### Scenario: Help module can be imported
- **WHEN** other code imports showHelp from the help module
- **THEN** the function is available for use

#### Scenario: Help module uses constants
- **WHEN** showHelp is called
- **THEN** it uses APP_NAME, APP_VERSION, APP_AUTHOR, and APP_DESCRIPTION from constants.ts

### Requirement: Help output displays correctly
The help module SHALL generate help text with the same format as before extraction.

#### Scenario: Help shows app description
- **WHEN** showHelp is called
- **THEN** it displays the app description from APP_DESCRIPTION

#### Scenario: Help shows usage
- **WHEN** showHelp is called
- **THEN** it displays the usage line with the app name

#### Scenario: Help shows all options
- **WHEN** showHelp is called
- **THEN** it displays all CLI options with their short and long forms

#### Scenario: Help shows example
- **WHEN** showHelp is called
- **THEN** it displays an example command

#### Scenario: Help shows version and author
- **WHEN** showHelp is called
- **THEN** it displays version from APP_VERSION and author from APP_AUTHOR
