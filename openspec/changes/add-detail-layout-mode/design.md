## Context

The current layout modes render tables in a grid pattern with relationship lines connecting them. The detail mode is a new layout option that renders tables as a vertical list with enhanced field information.

## Goals / Non-Goals

**Goals:**
- Add `--layout=detail` option
- Render tables in alternating pattern: table, spacing, table, spacing (single column)
- Center tables horizontally within max-width
- Suppress relationship line rendering
- Add field metadata columns: type, index, unique, required/optional, default

**Non-Goals:**
- Not changing the existing spaced/compact modes
- Not adding new relationship types

## Decisions

### 1. Grid structure for detail mode
Use 3-column grid: [spacing][table][spacing] repeated for each table row.

**Decision**: This maintains consistency with existing grid system while giving list-like appearance.

### 2. Table field columns
Each field row displays: name | type | index | unique | required | default

**Decision**: Use vertical dividers (|) within the table cell. Fields with no value show "-".

### 3. Relationship line suppression
Skip line rendering entirely when layout mode is detail.

**Decision**: Add early exit in line rendering based on layout mode check.

### 4. Horizontal centering
Calculate offset: (maxWidth - tableWidth) / 2, place table at that position.

**Decision**: Use same centering logic as grid-cell-alignment spec.

### 5. Separate layout engines
Each layout mode uses a dedicated layout engine to prevent cross-mode interference.

**Decision**: Create SpacedLayoutEngine, CompactLayoutEngine, and DetailLayoutEngine classes. Shared utilities for common logic (table rendering, grid calculations), but mode-specific behavior isolated.

### 6. CLI options parity
CLI options -i, -d, -c, -s are passed through to detail mode without modification.

**Decision**: The options are processed at the CLI/connection layer before layout engine is invoked, so they work identically in all modes.

## Risks / Trade-offs

- **[Risk]** Wide tables may exceed max-width → **[Mitigation]** Clamp table width to maxWidth, allow horizontal scroll
- **[Risk]** Many tables create long output → **[Mitigation]** This is expected behavior for detail mode