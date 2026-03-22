## MODIFIED Requirements

### Requirement: Automatic table arrangement
The system SHALL automatically arrange tables to minimize relationship line overlap.

#### Scenario: Place parent tables before children
- **WHEN** arranging tables with foreign key relationships
- **THEN** tables without incoming FKs SHALL be placed in earlier positions (higher/left) than tables that reference them

#### Scenario: Group related tables
- **WHEN** tables have FK relationships
- **THEN** the layout SHALL position related tables closer together to minimize connector length

#### Scenario: Layer-based vertical arrangement
- **WHEN** tables have multiple dependency levels
- **THEN** tables SHALL be arranged in layers where each layer contains tables at the same dependency depth
