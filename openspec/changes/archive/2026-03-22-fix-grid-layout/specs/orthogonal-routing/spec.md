## ADDED Requirements

### Requirement: Orthogonal line segments only
All relationship lines SHALL use only horizontal and vertical line segments (no diagonals).

#### Scenario: Horizontal segment characters
- **WHEN** drawing a horizontal line segment
- **THEN** use `-` characters

#### Scenario: Vertical segment characters
- **WHEN** drawing a vertical line segment
- **THEN** use `|` characters

#### Scenario: Junction characters
- **WHEN** lines intersect or turn
- **THEN** use `+` characters for junctions

### Requirement: Route through spacing cells
Relationship lines SHALL travel exclusively through spacing cells (never through table cells).

#### Scenario: Horizontal routing in spacing column
- **WHEN** connecting tables in the same row
- **THEN** the horizontal segment routes through the spacing column between them

#### Scenario: Vertical routing in spacing row
- **WHEN** connecting tables in different rows
- **THEN** the vertical segment routes through the spacing row between them

### Requirement: Centered routing in spacing cells
Lines within spacing cells SHALL be centered, not hugging edges.

#### Scenario: Centered in spacing column
- **WHEN** drawing a horizontal line through a spacing column
- **THEN** the line is at column center (not at left or right edge)

#### Scenario: Centered in spacing row
- **WHEN** drawing a vertical line through a spacing row
- **THEN** the line is at row center (not at top or bottom)

### Requirement: Arrow points toward PK field
The arrow at the end of a relationship line SHALL point toward the PK (referenced) field.

#### Scenario: Arrow pointing right
- **WHEN** the PK field is to the right of the connection point
- **THEN** use `>` arrow character

#### Scenario: Arrow pointing left
- **WHEN** the PK field is to the left of the connection point
- **THEN** use `<` arrow character

### Requirement: Y-coordinate alignment with fields
The vertical position of connection lines SHALL align exactly with the FK and PK field rows.

#### Scenario: FK field alignment
- **WHEN** drawing a connector from FK field "user_id"
- **THEN** the line starts/ends at the Y coordinate of the "user_id" row

#### Scenario: PK field alignment
- **WHEN** drawing a connector to PK field "id"
- **THEN** the line starts/ends at the Y coordinate of the "id" row

### Requirement: Single line per FK-PK pair
Each FK→PK relationship SHALL have exactly one line connecting the fields.

#### Scenario: No duplicate lines
- **WHEN** a FK references a PK
- **THEN** only one line is drawn between those fields

### Requirement: Routing pattern for same-row tables
Tables in the same row SHALL connect with:
1. Horizontal line from FK field to right edge
2. Continue through spacing column (centered)
3. Enter target table at PK field

#### Scenario: Same row connection
- **WHEN** USERS (row 0, col 0) has FK pointing to ORDERS (row 0, col 2)
- **THEN** the line routes horizontally through spacing column at col 1

### Requirement: Routing pattern for different-row tables
Tables in different rows SHALL connect with:
1. Horizontal from FK field to spacing column
2. Vertical through spacing row(s) to align with PK field Y
3. Horizontal to target table PK field

#### Scenario: Different row connection
- **WHEN** ORDERS (row 0) has FK pointing to USERS (row 2)
- **THEN** the line routes vertically through spacing row at row 1
