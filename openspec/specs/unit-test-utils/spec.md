# unit-test-utils Specification

## Purpose
TBD - created by archiving change add-unit-test-coverage. Update Purpose after archive.
## Requirements
### Requirement: BFS pathfinding
The system SHALL find paths between checkpoints using BFS algorithm.

#### Scenario: Direct path between adjacent checkpoints
- **WHEN** findPathBFS() is called with two adjacent checkpoints
- **THEN** it SHALL return array containing start and end checkpoints

#### Scenario: Path with turns
- **WHEN** findPathBFS() is called with checkpoints requiring turns
- **THEN** it SHALL return the path with fewest turns

#### Scenario: No path exists
- **WHEN** findPathBFS() is called with disconnected checkpoints
- **THEN** it SHALL return empty array

### Requirement: Boolean value parsing
The system SHALL parse string and boolean values to boolean or undefined.

#### Scenario: Parse true string values
- **WHEN** parseBooleanValue("on") is called
- **THEN** it SHALL return true

- **WHEN** parseBooleanValue("true") is called
- **THEN** it SHALL return true

- **WHEN** parseBooleanValue("yes") is called
- **THEN** it SHALL return true

- **WHEN** parseBooleanValue("1") is called
- **THEN** it SHALL return true

#### Scenario: Parse false string values
- **WHEN** parseBooleanValue("off") is called
- **THEN** it SHALL return false

- **WHEN** parseBooleanValue("false") is called
- **THEN** it SHALL return false

- **WHEN** parseBooleanValue("no") is called
- **THEN** it SHALL return false

- **WHEN** parseBooleanValue("0") is called
- **THEN** it SHALL return false

#### Scenario: Return undefined for invalid values
- **WHEN** parseBooleanValue("invalid") is called
- **THEN** it SHALL return undefined

- **WHEN** parseBooleanValue(123) is called
- **THEN** it SHALL return undefined

#### Scenario: Handle boolean input
- **WHEN** parseBooleanValue(true) is called
- **THEN** it SHALL return true

- **WHEN** parseBooleanValue(false) is called
- **THEN** it SHALL return undefined (as per implementation)

