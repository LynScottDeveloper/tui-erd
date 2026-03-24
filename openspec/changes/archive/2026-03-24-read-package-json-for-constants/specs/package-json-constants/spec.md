## ADDED Requirements

### Requirement: Constants read from package.json
The system SHALL read app metadata (name, version, author, description) from package.json at runtime.

#### Scenario: APP_NAME from package.json
- **WHEN** APP_NAME is imported from constants.ts
- **THEN** it returns the value of "name" from package.json

#### Scenario: APP_VERSION from package.json
- **WHEN** APP_VERSION is imported from constants.ts
- **THEN** it returns the value of "version" from package.json

#### Scenario: APP_AUTHOR from package.json
- **WHEN** APP_AUTHOR is imported from constants.ts
- **THEN** it returns the value of "author" from package.json

#### Scenario: APP_DESCRIPTION from package.json
- **WHEN** APP_DESCRIPTION is imported from constants.ts
- **THEN** it returns the value of "description" from package.json

### Requirement: Fallback values if package.json unavailable
The system SHALL provide fallback values if package.json cannot be read.

#### Scenario: Fallback when package.json missing
- **WHEN** package.json cannot be read
- **THEN** constants return fallback values (not empty/undefined)
