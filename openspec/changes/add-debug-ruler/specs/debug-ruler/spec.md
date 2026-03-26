## ADDED Requirements

### Requirement: Debug mode shows character-position ruler
When debug mode is enabled, the renderer SHALL display a horizontal character-position ruler at the top of the output showing character positions from 0 to maxWidth.

#### Scenario: Ruler displays at top of debug output
- **WHEN** debug mode is enabled and the diagram is rendered
- **THEN** a ruler SHALL appear at the top of the output (y=0 in charGrid)
- **AND** the ruler SHALL span exactly maxWidth characters

#### Scenario: Ruler uses dash pattern with position markers
- **WHEN** debug mode is enabled and maxWidth is, for example, 80
- **THEN** the ruler SHALL display a pattern like `---------1---------2---------3---------4---------5---------6---------7---------8`
- **WHERE** dash groups are 9 characters and numbers appear at 10-character intervals (0, 10, 20, 30, etc.)

#### Scenario: Ruler only appears in development mode with debug flag
- **WHEN** NODE_ENV is not 'development' OR the --debug flag is not present
- **THEN** the ruler SHALL NOT be rendered

#### Scenario: Ruler width matches grid totalWidth
- **WHEN** debug mode is enabled and grid.totalWidth equals maxWidth
- **THEN** the ruler SHALL be exactly grid.totalWidth characters wide
- **AND** the ruler SHALL NOT exceed the grid boundaries
