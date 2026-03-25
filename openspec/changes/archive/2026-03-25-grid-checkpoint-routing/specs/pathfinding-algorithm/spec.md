## ADDED Requirements

### Requirement: BFS Pathfinding
The system SHALL use Breadth-First Search (BFS) to find paths through checkpoints from origin to target.

#### Scenario: Find path between checkpoints
- **WHEN** finding a path from checkpoint A to checkpoint B
- **THEN** BFS explores checkpoint neighbors level by level until target is reached

#### Scenario: Adjacent checkpoints
- **WHEN** origin and target are adjacent checkpoints
- **THEN** return a path with just the two points

### Requirement: Checkpoint Neighbor Discovery
A checkpoint's neighbors SHALL be the horizontally and vertically adjacent checkpoints.

#### Scenario: Horizontal neighbors
- **WHEN** a checkpoint exists at (x, y)
- **THEN** it has horizontal neighbors at (x-1, y) and (x+1, y)

#### Scenario: Vertical neighbors
- **WHEN** a checkpoint exists at (x, y)
- **THEN** it has vertical neighbors at (x, y-1) and (x, y+1)

### Requirement: Path Cost
Each step between adjacent checkpoints SHALL have cost 1. Total path cost equals the number of steps.

#### Scenario: Cost of direct path
- **WHEN** origin and target are 3 checkpoints apart
- **THEN** path cost is 3

#### Scenario: Cost of indirect path
- **WHEN** origin and target require routing around an obstacle
- **THEN** path cost reflects total steps taken

### Requirement: Straight-Line Path Preference
When multiple paths have the same cost, the system SHALL prefer paths with fewer direction changes.

#### Scenario: Direct vs indirect
- **WHEN** a direct L-shaped path and a longer path have equal cost
- **THEN** prefer the L-shaped path with fewer turns

### Requirement: Path Representation
A path SHALL be represented as an ordered array of checkpoint coordinates.

#### Scenario: Simple path
- **WHEN** path is origin → checkpoint1 → checkpoint2 → target
- **THEN** representation is [(ox, oy), (c1x, c1y), (c2x, c2y), (tx, ty)]
