## ADDED Requirements

### Requirement: Many-to-Many notation
Lines connecting many-to-many relationships SHALL use `*` on both ends.

#### Scenario: Many-to-many relationship
- **WHEN** a table has multiple FKs pointing to tables with multiple references
- **THEN** the line notation is `*------*`

### Requirement: One-to-Many notation
Lines connecting one-to-many relationships SHALL use `<` on the "one" side and `*` on the "many" side.

#### Scenario: One-to-many relationship (FK on many side)
- **WHEN** a "posts" table has user_id FK pointing to "users"
- **THEN** the line notation is `<------*` (crow's foot toward posts)

### Requirement: Many-to-One notation
Lines connecting many-to-one relationships SHALL use `*` on the "many" side and `>` on the "one" side.

#### Scenario: Many-to-one relationship (FK on many side)
- **WHEN** an "order_items" table has product_id FK pointing to "products"
- **THEN** the line notation is `*------>` (crow's foot toward order_items)

### Requirement: Route sideways first
Lines SHALL move horizontally from the origin field first before routing vertically.

#### Scenario: Sideways-first routing
- **WHEN** drawing a connector from FK field to PK field
- **THEN** the line extends horizontally from table edge before any vertical movement

### Requirement: Decide path near spacing column center
Lines SHALL determine vertical routing at or near the center of the spacing column.

#### Scenario: Path decision at spacing column
- **WHEN** the line reaches the spacing column
- **THEN** vertical routing is calculated from that position to align with PK field

### Requirement: Avoid overlapping other lines
Lines SHALL route to avoid overlapping previously drawn lines when possible.

#### Scenario: Line collision avoidance
- **WHEN** a direct path would overlap an existing line
- **THEN** the line SHALL offset vertically within the spacing column to avoid overlap

### Requirement: Never draw over tables
Lines SHALL never be drawn within table cell boundaries.

#### Scenario: Table collision prevention
- **WHEN** routing a line
- **THEN** all line segments MUST be placed outside table cell boundaries
