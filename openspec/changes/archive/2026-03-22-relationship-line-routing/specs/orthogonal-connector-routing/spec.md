## ADDED Requirements

### Requirement: Route through spacing cells only
Connector lines SHALL route exclusively through spacing cells (never through table cells).

#### Scenario: Routing through spacing column
- **WHEN** connecting two tables in the same row
- **THEN** the line travels through the spacing column between them

#### Scenario: Routing through spacing row
- **WHEN** connecting two tables in different rows
- **THEN** the line travels through the spacing row between them

### Requirement: Direction changes through spacing cells
Connector lines SHALL change direction (horizontal/vertical) only within spacing cells.

#### Scenario: Same-row tables
- **WHEN** FK and PK tables are in the same row
- **THEN** the connector is a single horizontal line through the spacing column

#### Scenario: Different-row tables
- **WHEN** FK and PK tables are in different rows
- **THEN** the connector changes direction through a spacing cell (horizontal → vertical → horizontal)

### Requirement: Centered in spacing cells
Lines SHALL be centered within spacing cells, not hugging edges.

#### Scenario: Centered in spacing column
- **WHEN** routing horizontally through a spacing column
- **THEN** the line is at `spacingColumnX + spacingWidth/2`

#### Scenario: Centered in spacing row
- **WHEN** routing vertically through a spacing row
- **THEN** the line is at `spacingRowY + spacingHeight/2`

### Requirement: Y-position alignment with fields
Connector lines SHALL start/end at the exact Y position of their respective FK and PK fields.

#### Scenario: FK field alignment
- **WHEN** drawing a connector from FK field "user_id" (3rd row of FK table)
- **THEN** the connector starts at Y position `tableTopY + 3 + headerOffset`

### Requirement: Arrow direction toward PK
The connector arrow SHALL point toward the PK field.

#### Scenario: Arrow pointing left
- **WHEN** PK table is to the left of FK table
- **THEN** the arrow character is `<`

#### Scenario: Arrow pointing right
- **WHEN** PK table is to the right of FK table
- **THEN** the arrow character is `>`
