## ADDED Requirements

### Requirement: Route to spacing column center first
The LineRenderer SHALL route the line horizontally from the origin to the center of the spacing column.

#### Scenario: Horizontal to spacing column
- **WHEN** origin is at x=10 and spacing column center is at x=15
- **THEN** the line travels from x=10 to x=15 horizontally

### Requirement: Decide path based on target position
The LineRenderer SHALL decide the routing path based on whether target is in the same or different row.

#### Scenario: Same row - direct horizontal
- **WHEN** origin and target are in the same row
- **THEN** line routes directly horizontally through spacing column to target

#### Scenario: Different row - L-shaped path
- **WHEN** origin and target are in different rows
- **THEN** line routes: horizontal → vertical → horizontal (L-shape)

### Requirement: Route through spacing cells only
The LineRenderer SHALL route lines only through spacing cells, never through table cells.

#### Scenario: Stay in spacing cells
- **WHEN** routing between two tables
- **THEN** all line segments pass through spacing columns/rows, not table cells

### Requirement: Draw label on connector
The LineRenderer SHALL draw the relationship label on the connector line.

#### Scenario: Label placement
- **WHEN** drawing a connector with label "user_id"
- **THEN** the text "user_id" appears on the connector line

### Requirement: Draw arrow toward target
The LineRenderer SHALL draw an arrow pointing toward the target (PK) field.

#### Scenario: Arrow pointing right
- **WHEN** target is to the right of origin
- **THEN** the arrow character is `>`

#### Scenario: Arrow pointing left
- **WHEN** target is to the left of origin
- **THEN** the arrow character is `<`

### Requirement: Y-alignment with fields
The LineRenderer SHALL align the line start/end with the exact Y position of the respective fields.

#### Scenario: Align with FK field Y
- **WHEN** origin is the "user_id" field at row 3
- **THEN** the line starts at Y position corresponding to row 3
