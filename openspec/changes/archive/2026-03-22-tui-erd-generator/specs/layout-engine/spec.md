## ADDED Requirements

### Requirement: Automatic table layout
The system SHALL automatically position tables in a readable layout that avoids overlaps and minimizes line crossings.

#### Scenario: Arrange tables in grid pattern
- **WHEN** layout engine receives multiple tables
- **THEN** it SHALL arrange tables in a grid pattern, placing independent tables horizontally and dependent tables vertically

#### Scenario: Respect width constraint
- **WHEN** laying out tables
- **THEN** the total rendered width SHALL NOT exceed the configured maxWidth (default 80 columns)

#### Scenario: Handle overflow with multi-row layout
- **WHEN** tables cannot fit within maxWidth horizontally
- **THEN** the layout engine SHALL wrap to additional rows, preserving visual grouping of related tables

#### Scenario: Position related tables adjacently
- **WHEN** tables have foreign key relationships
- **THEN** the layout engine SHALL position them closer together to minimize relationship line lengths

#### Scenario: Prevent table box overlaps
- **WHEN** rendering multiple tables
- **THEN** no two tables SHALL overlap in the rendered output

### Requirement: Layout algorithm inputs and outputs
The layout engine SHALL accept:
- Array of table IR objects with name, dimensions (width/height based on content)
- Configured maxWidth constraint
- Foreign key relationship graph

The layout engine SHALL produce:
- Array of positioned table objects with x, y coordinates for each table's top-left corner

### Requirement: Vertical expansion preference
The system SHALL prefer vertical expansion (taller tables) over horizontal overflow when optimizing for space efficiency.
