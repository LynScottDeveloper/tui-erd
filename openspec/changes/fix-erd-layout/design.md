## Context

The ERD renderer currently has issues:
1. Tables render adjacent without spacing
2. Relationship lines (connecting FKs to referenced PKs) are not drawn
3. Table boxes have inconsistent widths due to dynamic content sizing

## Goals / Non-Goals

**Goals:**
- Render perfectly rectangular table boxes with fixed width per table
- Add visible vertical and horizontal lines connecting FK columns to referenced tables
- Maintain consistent spacing between tables (minimum 2 spaces)

**Non-Goals:**
- Curved or orthogonal relationship lines (simple ASCII lines only)
- Detailed cardinalities (1:1, 1:N) annotations

## Decisions

### 1. Fixed Width Per Table
**Decision:** Calculate table width once based on longest content, use for all rows
**Rationale:** Ensures perfect rectangles, avoids ragged edges

### 2. Relationship Lines
**Decision:** Draw vertical connector lines below source table, horizontal lines to target
**Rationale:** Simple ASCII approach, easy to understand at a glance

### 3. Spacing
**Decision:** Add minimum 4-character gap between adjacent tables
**Rationale:** Visual separation improves readability

### 4. Layout Spacing
**Decision:** Layout engine places tables with explicit gaps
**Rationale:** Ensures spacing from the start, not just visual padding
