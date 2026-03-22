## MODIFIED Requirements

### Requirement: Connector space management
The system SHALL draw relationship connectors only in empty space, never overwriting table content.

#### Scenario: Connector avoids table boxes
- **WHEN** drawing relationship connectors
- **THEN** no connector character SHALL be placed over table box characters

#### Scenario: Labels in connector channels
- **WHEN** placing FK labels
- **THEN** labels SHALL be positioned in the gap between tables, not over any table
