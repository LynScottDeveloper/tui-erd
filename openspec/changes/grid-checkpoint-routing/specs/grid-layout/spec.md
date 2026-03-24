## ADDED Requirements

### Requirement: Grid Structure
The system SHALL use a grid-based layout with table cells (T) and spacing cells (S) arranged in a checkerboard pattern.

#### Scenario: 1-column layout
- **WHEN** rendering a schema with 1-3 tables
- **THEN** tables are placed in a single column with spacing cells between rows

#### Scenario: 2-column layout
- **WHEN** rendering a schema with 4-6 tables
- **THEN** tables are placed in two columns with spacing cells between columns and rows

#### Scenario: 3-column layout
- **WHEN** rendering a schema with 7+ tables
- **THEN** tables are placed in three columns with spacing cells between columns and rows

### Requirement: Cell Dimensions
Each table cell SHALL be sized to fit the largest table plus padding. Each spacing cell SHALL be at least 5 characters wide and 3 rows tall.

#### Scenario: Large table in cell
- **WHEN** a table has many columns
- **THEN** the table cell expands to accommodate the table width

#### Scenario: Spacing cell minimum
- **WHEN** all tables are small
- **THEN** spacing cells maintain minimum 5x3 dimensions

### Requirement: Checkpoint Placement
Checkpoints (O) SHALL be placed at the center of each spacing cell.

#### Scenario: Checkpoint at spacing cell center
- **WHEN** a spacing cell exists
- **THEN** a checkpoint is placed at its center coordinates

#### Scenario: Checkpoint connectivity
- **WHEN** two spacing cells are adjacent horizontally or vertically
- **THEN** checkpoints are connected via straight-line paths

### Requirement: Table Cell Isolation
Each table SHALL be positioned entirely within its designated table cell, with spacing cells on all four sides.

#### Scenario: Table within bounds
- **WHEN** a table is rendered
- **THEN** no part of the table extends into spacing cells
