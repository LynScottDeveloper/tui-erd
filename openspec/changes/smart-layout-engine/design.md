## Context

Tables should be arranged based on their relationships - parent tables (referenced by FKs) should be positioned before/pabove their children.

## Decisions

### Algorithm: Dependency-Based Layering
1. Topological sort to determine table layers
2. Tables with no incoming FKs go in layer 0
3. Tables referencing layer N go in layer N+1
4. Place each layer in a row

### Placement Strategy
- First determine layers based on FK dependencies
- Place tables in same layer horizontally
- Place dependent tables in later layers vertically below
- Add spacing between layers for connector visibility
