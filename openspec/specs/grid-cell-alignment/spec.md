## ADDED Requirements

### Requirement: Tables centered within cells
Each table SHALL be horizontally and vertically centered within its table cell.

#### Scenario: Horizontal centering
- **WHEN** a table cell is wider than the table it contains
- **THEN** the table SHALL be offset from the left edge by (cellWidth - tableWidth) / 2 characters

#### Scenario: Vertical centering
- **WHEN** a table cell is taller than the table it contains
- **THEN** the table SHALL be offset from the top edge by (cellHeight - tableHeight) / 2 lines

#### Scenario: Table exceeds cell dimensions
- **WHEN** a table is larger than its assigned cell in either dimension
- **THEN** the cell SHALL expand to accommodate the table plus 2-character/line padding