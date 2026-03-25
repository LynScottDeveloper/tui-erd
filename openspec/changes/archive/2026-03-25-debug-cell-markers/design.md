## Context

The debug mode currently shows '@' markers at checkpoint positions to help visualize the grid structure. However, this doesn't clearly show the cell boundaries. Adding corner markers will provide better visual distinction between table cells and spacing cells.

## Goals / Non-Goals

**Goals:**
- Add green '+' markers at top-right corner of each table cell
- Add blue '+' markers at top-right corner of each spacing cell
- Keep existing '@' checkpoint markers for backward compatibility

**Non-Goals:**
- Modify the layout algorithm
- Change any non-debug functionality

## Decisions

1. **Corner marker positions**: Top-right corner of each cell (x + width - 1, y)
   - Rationale: Top-right is less likely to overlap with existing content

2. **Color scheme**:
   - Table cells: Green (`\x1b[38;5;82m`)
   - Spacing cells: Blue (`\x1b[38;5;75m` or cyan `\x1b[38;5;51m`)
   - Checkpoints: Keep existing green (`\x1b[38;5;82m`)

## Risks / Trade-offs

- Potential overlap with table content if cell is narrow - mitigated by checking if position is occupied
- More markers on screen may be visually busy - but this is debug-only mode