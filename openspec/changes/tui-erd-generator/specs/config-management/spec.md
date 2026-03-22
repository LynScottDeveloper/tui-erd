## ADDED Requirements

### Requirement: JSON configuration file support
The system SHALL support configuration via a JSON file named `.tui-erd.config.json`.

#### Scenario: Load local project config
- **WHEN** a file named `.tui-erd.config.json` exists in the current working directory
- **THEN** the system SHALL load configuration from that file

#### Scenario: Fallback to user home config
- **WHEN** no local config file exists
- **THEN** the system SHALL check for `.tui-erd.config.json` in the user's home directory

#### Scenario: CLI flags override config file
- **WHEN** both a config file and CLI flags are provided
- **THEN** CLI flag values SHALL take precedence over config file values

#### Scenario: Validate config schema
- **WHEN** a config file is loaded
- **THEN** the system SHALL validate it against the expected schema and emit an error for invalid properties

### Requirement: Configurable options
The configuration file SHALL support the following options:
```json
{
  "maxWidth": 80,
  "color": true,
  "theme": "dark",
  "layout": "auto"
}
```

### Requirement: Default values
The system SHALL use the following default values when not specified in config or CLI:
- maxWidth: 80
- color: true
- theme: "dark"
- layout: "auto"
