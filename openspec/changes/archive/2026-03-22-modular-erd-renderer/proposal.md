## Why

The current `ERDRenderer` class handles both table rendering and line rendering in monolithic methods. This makes the code harder to test, maintain, and extend. Separating these concerns into dedicated classes will improve code organization and reusability.

## What Changes

- **BREAKING**: Refactor `ERDRenderer` into separate classes:
  - `TableRenderer`: Takes table structure + coordinates, draws the table box
  - `LineRenderer`: Takes origin/target coordinates + label + direction, draws connector lines
- Lines route: origin field → spacing column center → decide path → target field
- Lines can change direction within spacing cells as needed
- Keep main `ERDRenderer` class as orchestrator that coordinates both

## Capabilities

### New Capabilities
- `table-renderer`: Dedicated class for rendering table boxes with columns, PK/FK markers
- `line-renderer`: Dedicated class for rendering connector lines with flexible routing

### Modified Capabilities
- `orthogonal-connector-routing`: Moved to LineRenderer class

## Impact

- `src/renderer/erd-renderer.js`: Refactored into separate classes
- `src/renderer/table-renderer.js`: New class for table rendering
- `src/renderer/line-renderer.js`: New class for line rendering
