# unit-test-layout Specification

## Purpose
TBD - created by archiving change add-unit-test-coverage. Update Purpose after archive.
## Requirements
### Requirement: Layout engine positions tables
The system SHALL calculate positions for all tables in the diagram.

#### Scenario: Empty tables array
- **WHEN** layout() is called with empty array
- **THEN** it SHALL return empty positions Map and empty grid

#### Scenario: Single table layout
- **WHEN** layout() is called with one table
- **THEN** the table SHALL be positioned at origin (0, 0)

#### Scenario: Multiple tables in grid
- **WHEN** layout() is called with 4 tables
- **THEN** tables SHALL be arranged in 2x2 grid

### Requirement: Table width calculation
The system SHALL calculate the rendered width of a table.

#### Scenario: Calculate table width with PK and FK
- **WHEN** calculateTableWidth() is called on a table
- **THEN** it SHALL account for "* " prefix for PK and "(FK)" suffix for FK columns

### Requirement: Table height calculation
The system SHALL calculate the rendered height of a table.

#### Scenario: Calculate table height
- **WHEN** getTableHeight() is called on a table with 5 columns
- **THEN** it SHALL return 9 (3 header + 5 columns + 1 footer)

### Requirement: Best layout selection
The system SHALL find optimal layout when random optimization is enabled.

#### Scenario: Single table returns same layout
- **WHEN** getBestLayout() is called with one table
- **THEN** it SHALL return the only possible layout

#### Scenario: Multiple layouts compared
- **WHEN** getBestLayout() is called with tables having relationships
- **THEN** it SHALL return the layout with lowest cost (shortest connections)

### Requirement: Detail layout mode
The system SHALL arrange tables vertically in detail mode.

#### Scenario: Detail layout stacks tables vertically
- **WHEN** layout() is called with layoutType "detail" and multiple tables
- **THEN** tables SHALL be arranged in a single column, vertically stacked

