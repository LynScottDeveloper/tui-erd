## ADDED Requirements

### Requirement: Row height based on tallest table
Each row's height SHALL be calculated as the tallest table in that row plus vertical padding.

#### Scenario: Row height with varying table heights
- **WHEN** a row contains tables of different heights (e.g., 5, 8, 6 lines)
- **THEN** the row height SHALL be set to the tallest table (8) plus 2 lines of padding = 10 lines

#### Scenario: Single table row
- **WHEN** a row contains only one table
- **THEN** the row height SHALL equal that table's height plus 2 lines of padding

#### Scenario: Row height never shrinks below minimum
- **WHEN** calculated row height is less than minimum required
- **THEN** the row SHALL use the minimum height of 3 lines