## Context

Current `ERDRenderer` class has monolithic `renderTable()` and `drawConnector()` methods. This makes unit testing difficult and the code hard to follow.

## Goals / Non-Goals

**Goals:**
- Separate table rendering into `TableRenderer` class
- Separate line rendering into `LineRenderer` class
- Keep `ERDRenderer` as orchestrator
- Lines route: origin → spacing column center → path decision → target

**Non-Goals:**
- Change rendering output format
- Add new features

## Decisions

### TableRenderer Class

```javascript
class TableRenderer {
  render(table, x, y, width) {
    // Draw box with columns
    // Mark PK with *, FK with (FK)
  }
}
```

### LineRenderer Class

```javascript
class LineRenderer {
  constructor(gridMeta, charGrid, tableBounds) {}
  
  drawLine(origin, target, label, direction) {
    // origin: { x, y } - FK field position
    // target: { x, y } - PK field position  
    // label: string - e.g., "user_id"
    // direction: 'left' | 'right'
    
    // 1. Go horizontally to spacing column center
    // 2. Decide path (same row = direct, different row = L-shaped)
    // 3. Route through spacing cells
    // 4. Draw arrow toward target
  }
}
```

### Routing Algorithm

1. Start at origin (FK field, right edge of table)
2. Move horizontally to spacing column center
3. If target is in same row: continue horizontally to target
4. If target is in different row: move vertically to spacing row center, then horizontally to target
5. Draw arrow pointing toward target

## Risks / Trade-offs

[Risk] Refactoring may introduce bugs → Mitigation: Keep tests passing
[Risk] Interface changes may break external code → Mitigation: This is internal refactor
