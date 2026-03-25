## MODIFIED Requirements

### Requirement: Checkpoint-Based Routing
All relationship lines SHALL route from origin to target by passing through checkpoints. The path SHALL be: origin → checkpoint(s) → target.

#### Scenario: Simple horizontal routing
- **WHEN** origin and target are at the same Y level in adjacent columns
- **THEN** line routes through a single checkpoint between them

#### Scenario: Vertical routing
- **WHEN** origin and target are in different rows
- **THEN** line routes through vertical checkpoints to reach target Y level

#### Scenario: L-shaped routing with checkpoints
- **WHEN** origin and target require both horizontal and vertical movement
- **THEN** line routes through corner checkpoints at cell intersections in L-shape

### Requirement: Pathfinding via BFS
The system SHALL use Breadth-First Search to find a path through checkpoints from origin to target.

#### Scenario: Shortest path found
- **WHEN** multiple paths exist between origin and target
- **THEN** BFS returns the path with fewest turns and shortest length

#### Scenario: Direct path available
- **WHEN** origin and target checkpoints are adjacent
- **THEN** line draws directly between them

### Requirement: Checkpoint Grid Alignment
Checkpoints SHALL be positioned at grid cell intersections that align with table edges, ensuring predictable routing paths.

#### Scenario: Spaced layout mode
- **WHEN** layout mode is `spaced`
- **THEN** checkpoint grid SHALL be rebuilt after table positions are finalized to ensure alignment

#### Scenario: Compact layout mode
- **WHEN** layout mode is `compact`
- **THEN** checkpoints SHALL use the spacing cell positions from the grid with horizontal padding

### Requirement: Line Drawing Through Checkpoints
The system SHALL draw straight line segments (`-` or `|`) between consecutive points in the path.

#### Scenario: Horizontal segment
- **WHEN** two consecutive path points have the same Y coordinate
- **THEN** draw `-` characters between them

#### Scenario: Vertical segment
- **WHEN** two consecutive path points have the same X coordinate
- **THEN** draw `|` characters between them

#### Scenario: Corner point
- **WHEN** path turns at a checkpoint
- **THEN** draw `+` character at the corner

### Requirement: Origin and Target Checkpoints
The origin and target checkpoints SHALL be at the edge of the table cell, aligned with the relevant foreign key column.

#### Scenario: Right-side origin
- **WHEN** FK column is on the right edge of source table
- **THEN** origin checkpoint is at the right edge of source table cell

#### Scenario: Left-side target
- **WHEN** PK column is on the left edge of target table
- **THEN** target checkpoint is at the left edge of target table cell

### Requirement: Line Collision Handling
Lines MAY overlap other lines if no clear alternative path exists.

#### Scenario: Overlapping lines necessary
- **WHEN** two relationships require the same path segment
- **THEN** lines may share the same `-` or `|` characters
