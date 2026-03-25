## Context

The current TUI-ERD layout engine positions tables in a simple grid without dedicated spacing cells. The line renderer uses L-shaped connectors that attempt to find a vertical X coordinate that avoids table collisions, but this approach fails when tables are arranged such that no clean path exists between origin and target.

The grid system (per `grid-system.md`) introduces a checkerboard pattern of table cells (T) and spacing cells (S), with checkpoints (O) at the intersections of spacing cells. Lines then route through checkpoints: `origin → checkpoint → checkpoint → ... → target`.

Current limitations:
- Lines sometimes pass through intermediate tables (e.g., ORDERS→CUSTOMERS passing through ORDER_ITEMS)
- The `findAvailableVerticalX` algorithm is O(n²) with many edge cases
- No guarantee that lines stay within spacing cells

## Goals / Non-Goals

**Goals:**
- Implement a grid system with interleaved table cells (T) and spacing cells (S)
- Route all relationship lines through checkpoint cells (O) at spacing cell intersections
- Lines should avoid table cells when possible but may overlap other lines if necessary
- Support 1, 2, or 3 columns of tables per row (as per current layout engine)

**Non-Goals:**
- Perfect optimal pathfinding (A* with full cost optimization is out of scope; BFS/straight-line paths acceptable)
- 3D or multi-floor routing
- Diagonal line routing
- Dynamic re-routing on user interaction

## Decisions

### Decision 1: Grid Structure

**Choice:** Use a checkerboard pattern where every table cell is surrounded by spacing cells.

**Rationale:** This provides maximum flexibility for routing lines in any direction. Each table cell is isolated by spacing cells on all sides, creating natural corridors for lines.

**Alternative considered:** Dedicated routing rows/columns (like in circuit board routing). Rejected because it constrains routing to fixed directions and complicates handling of tables at arbitrary positions.

### Decision 2: Cell Sizes

**Choice:** Table cells sized to fit the largest table; spacing cells minimum 5 characters wide and 3 rows tall.

**Rationale:** This matches the current layout behavior where tables are centered in cells, while ensuring spacing cells are large enough to draw meaningful connector lines.

### Decision 3: Checkpoint Placement

**Choice:** Place checkpoints at the center of each spacing cell (intersection points of the four surrounding table cells).

**Rationale:** Checkpoints at cell centers maximize the number of routing options while keeping paths relatively straight. Checkpoints serve as "waypoints" that lines must pass through.

### Decision 4: Pathfinding Algorithm

**Choice:** BFS (Breadth-First Search) from origin checkpoint to target checkpoint, preferring straight-line paths.

**Implementation Details:**
- The graph consists of `Checkpoint` nodes connected to their horizontal and vertical neighbors.
- BFS will be enhanced to track the incoming direction for each node.
- When multiple paths reach the same checkpoint, the one with the same direction as the previous step is preferred (to minimize turns).
- If no path exists through checkpoints, fallback to the legacy L-shaped connector.

### Decision 5: Line Drawing

**Choice:** Draw straight line segments between consecutive checkpoints, using `-` and `|` characters.

**Implementation Details:**
- `drawPath(path: Checkpoint[])` iterates through the path.
- For each segment `(path[i], path[i+1])`:
  - If `path[i].y === path[i+1].y`, call `drawHorizontalSegment`.
  - If `path[i].x === path[i+1].x`, call `drawVerticalSegment`.
- Place a `+` character at each checkpoint that represents a turn in the path.
- Special handling for the first and last segments to connect to the table edges.

### Decision 6: Integration Strategy

**Choice:** Parallel implementation with a feature toggle (presence of `grid` object).

**Rationale:** Allows testing the new system while keeping the old one functional as a fallback. `ERDRenderer` will check if a `grid` is provided; if so, it uses the new routing. `LayoutEngine` will be updated to return the `Grid` object.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Increased grid size may slow rendering | Use efficient BFS; grid size is bounded by terminal width |
| Checkpoint routing may produce longer paths than direct L-shaped | Accept slightly longer paths for predictability |
| Horizontal-only lines may not reach vertical targets | Checkpoints at every spacing cell ensure connectivity |
| Migration: existing layout tests may fail | Update tests to reflect new coordinate system |

## Migration Plan

1. **Phase 1:** Implement new `Grid` and `Checkpoint` types; create grid layout algorithm in parallel with current layout
2. **Phase 2:** Implement checkpoint-based pathfinding alongside existing line routing
3. **Phase 3:** Add flag to switch between old/new rendering (for testing)
4. **Phase 4:** Remove old routing, update all tests
5. **Phase 5:** Remove migration flags, clean up deprecated code

**Rollback:** Keep git history of previous implementation. Rollback = revert to previous commit.

## Open Questions

1. **Q:** Should checkpoints be mandatory waypoints or optional intermediate points?
   **A:** Mandatory. Lines must pass through checkpoints to ensure they travel through spacing cells.

2. **Q:** How to handle tables that span multiple column/row cells?
   **A:** Tables always occupy exactly one cell; larger tables increase cell size.

3. **Q:** What cost/priority for line-to-line overlap?
   **A:** Allowed but penalized in pathfinding. Lines may overlap if no clear alternative exists.
