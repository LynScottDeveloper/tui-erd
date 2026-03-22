## 1. TableRenderer Class

- [x] 1.1 Create src/renderer/table-renderer.js with TableRenderer class
- [x] 1.2 Implement render(table, x, y, width) method
- [x] 1.3 Add PK marking with * prefix
- [x] 1.4 Add FK marking with (FK) suffix
- [x] 1.5 Calculate rendered width based on longest column

## 2. LineRenderer Class

- [x] 2.1 Create src/renderer/line-renderer.js with LineRenderer class
- [x] 2.2 Implement constructor with gridMeta, charGrid, tableBounds
- [x] 2.3 Implement drawLine(origin, target, label, direction) method
- [x] 2.4 Route horizontally to spacing column center first
- [x] 2.5 Implement same-row routing (direct horizontal)
- [x] 2.6 Implement different-row routing (L-shaped through spacing)
- [x] 2.7 Draw arrow pointing toward target

## 3. ERDRenderer Orchestrator

- [x] 3.1 Refactor ERDRenderer to use TableRenderer and LineRenderer
- [x] 3.2 Update render() to coordinate table and line rendering
- [x] 3.3 Ensure backward compatibility with existing tests

## 4. Testing

- [x] 4.1 Run existing tests to ensure no regressions
- [x] 4.2 Verify tables render with PK/FK markers
- [x] 4.3 Verify lines route through spacing cells
- [x] 4.4 Verify arrows point toward PK fields
