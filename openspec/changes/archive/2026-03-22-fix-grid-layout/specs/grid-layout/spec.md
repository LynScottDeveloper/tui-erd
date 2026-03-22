## ADDED Requirements

### Requirement: Grid matrix structure
The layout engine SHALL arrange tables in a grid matrix where:
- `row % 2 == 0 && col % 2 == 0` → TABLE cell
- All other positions → SPACING cell

#### Scenario: 2x2 tables layout
- **WHEN** rendering 4 tables with a 2x2 grid
- **THEN** the grid structure is:
  ```
  [Table] [Space] [Table]
  [Space] [Space] [Space]
  [Table] [Space] [Table]
  [Space] [Space] [Space]
  ```

#### Scenario: 3x3 tables layout
- **WHEN** rendering 9 tables with a 3x3 grid
- **THEN** the grid structure is:
  ```
  [Table] [Space] [Table] [Space] [Table]
  [Space] [Space] [Space] [Space] [Space]
  [Table] [Space] [Table] [Space] [Table]
  [Space] [Space] [Space] [Space] [Space]
  [Table] [Space] [Table] [Space] [Table]
  ```

### Requirement: Table cell sizing
Each table cell SHALL be sized to fit the largest table in its row/column.

#### Scenario: Column width sizing
- **WHEN** tables have widths 10, 15, 8 characters
- **THEN** all table cells in that column use width 15

#### Scenario: Row height sizing
- **WHEN** tables have heights 6, 8, 5 rows
- **THEN** all table cells in that row use height 8

### Requirement: Spacing cell dimensions
Spacing cells SHALL have consistent dimensions:
- Horizontal spacing columns: 8 characters wide
- Vertical spacing rows: 3 characters tall

#### Scenario: Spacing column width
- **WHEN** a spacing column is created
- **THEN** it occupies exactly 8 character positions

#### Scenario: Spacing row height
- **WHEN** a spacing row is created
- **THEN** it occupies exactly 3 character positions

### Requirement: 100% horizontal space usage
The grid SHALL fill 100% of available horizontal space (maxWidth).

#### Scenario: Tables expand to fill width
- **WHEN** maxWidth is 120 and grid requires 100 characters
- **THEN** spacing cells expand to fill remaining 20 characters (distributed evenly)

### Requirement: Tables aligned in rows and columns
All tables SHALL align perfectly in their designated grid positions.

#### Scenario: Left-aligned tables in column
- **WHEN** tables are positioned in column 0
- **THEN** all tables start at the same X coordinate

#### Scenario: Top-aligned tables in row
- **WHEN** tables are positioned in row 0
- **THEN** all tables start at the same Y coordinate
