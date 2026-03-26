# unit-test-config Specification

## Purpose
TBD - created by archiving change add-unit-test-coverage. Update Purpose after archive.
## Requirements
### Requirement: Config file discovery
The system SHALL find config files in local directory or home directory.

#### Scenario: Find local config file
- **WHEN** .tui-erd.config.json exists in cwd
- **WHEN** findConfigFile() is called
- **THEN** it SHALL return the path to the local config file

#### Scenario: Find home config file
- **WHEN** no local config file exists
- **WHEN** .tui-erd.config.json exists in home directory
- **WHEN** findConfigFile() is called
- **THEN** it SHALL return the path to the home config file

#### Scenario: No config file exists
- **WHEN** no config file exists in cwd or home
- **WHEN** findConfigFile() is called
- **THEN** it SHALL return null

### Requirement: Config loading with CLI overrides
The system SHALL load config from file and override with CLI options.

#### Scenario: Load defaults when no config
- **WHEN** no config file exists
- **WHEN** loadConfig() is called
- **THEN** it SHALL return DEFAULT_CONFIG values

#### Scenario: Override maxWidth from CLI
- **WHEN** config file has maxWidth: 100
- **WHEN** loadConfig({ maxWidth: 120 }) is called
- **THEN** returned config SHALL have maxWidth: 120

#### Scenario: Validate config keys
- **WHEN** config file contains invalid keys
- **WHEN** validateConfig() is called
- **THEN** it SHALL only return valid keys

### Requirement: Config schema retrieval
The system SHALL provide configuration schema definitions.

#### Scenario: Get config schema
- **WHEN** getConfigSchema() is called
- **THEN** it SHALL return an object with type and default for each config option

