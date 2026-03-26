## Context

The tui-erd project is a CLI tool that parses SQL schemas and renders ERD diagrams in the terminal. The codebase is functional but lacks documentation on complex components. The user wants to add documentation to complex blocks while avoiding over-commenting, and clean up any unused code.

## Goals / Non-Goals

**Goals:**
- Add JSDoc comments to complex classes, functions, and methods where the logic is not obvious
- Update help.ts to fix typos and align with actual CLI parser options
- Remove unused imports, variables, and functions
- Fix minor issues that don't affect functionality

**Non-Goals:**
- Add comments to every function or property
- Rewrite any working code
- Add tests (covered by separate change)
- Change any runtime behavior
- Document simple getter/setter or obvious utility functions

## Decisions

1. **Documentation approach**: Only document complex logic where the "why" is not obvious from reading the code. Examples: LayoutEngine grid calculations, pathfinding algorithm, line rendering logic.

2. **Help text alignment**: Compare help.ts with cli/parser.ts to ensure all options match. Current issue: help shows `-s, --stats` but parser shows different description.

3. **Code cleanup approach**: Use TypeScript compiler to identify unused code. Run `npx tsc --noEmit` and review warnings.

## Risks / Trade-offs

- [Risk] Over-documenting simple code → Mitigation: Only document when complexity warrants explanation
- [Risk] Accidentally breaking working code → Mitigation: No refactoring, only documentation and removal of unused items

## Open Questions

- Should we add type documentation to all exported interfaces in types/index.ts? (Decision: No, keep it minimal unless complex)
- How to handle the unused normalizeSpacingCellWidths method in layout-engine.ts? (Decision: Check if it's truly unused, remove if confirmed)