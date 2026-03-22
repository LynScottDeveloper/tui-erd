## Context

A CLI tool is needed to visualize SQLite database schemas directly in the terminal. The tool must parse SQL files, extract schema metadata, and render ER diagrams using ASCII/Unicode characters while respecting terminal width constraints.

## Goals / Non-Goals

**Goals:**
- Parse SQLite CREATE TABLE statements to extract tables, columns, primary keys, and foreign keys
- Render readable ER diagrams in the terminal with ASCII/Unicode/emojis box-drawing characters
- Automatically layout tables respecting 80-column width constraint
- Support configuration via JSON file with CLI flag override
- Provide color-coded output for primary keys, foreign keys, field types, and relationships

**Non-Goals:**
- Schema editing or modification capabilities
- Database connections (only file-based SQL parsing)
- GUI or web interface
- Support for all database vendors (SQLite first, others future)

## Decisions

### 1. Language and Runtime
**Decision:** Use Node.js with JavaScript/TypeScript
**Rationale:** 
- Rich ecosystem for CLI tools (Commander.js, Yargs)
- TUI frameworks like Blessed/Ink well-supported
- Chalk provides reliable cross-platform color support
- Team likely familiar with JavaScript

### 2. TUI Framework
**Decision:** Blessed ( Blessed-Contrib for layout)
**Rationale:**
- Pure JavaScript, no native dependencies
- Handles terminal resize events natively
- Supports mouse events if needed later
- Active maintenance and good documentation

### 3. CLI Parsing
**Decision:** Commander.js
**Rationale:**
- Lightweight, standard choice for Node CLIs
- Built-in help generation
- TypeScript support
- Smaller footprint than Yargs

### 4. Layout Algorithm
**Decision:** Grid-based packing with topological sorting
**Rationale:**
- Deterministic layout that respects width constraints
- Easier to debug and test than force-directed graphs
- Can process 100+ tables efficiently
- Topological sort ensures related tables are positioned together

### 5. Configuration File Resolution
**Decision:** Check local first, then user home directory
**Rationale:**
- Follows convention of ESLint, Prettier, etc.
- Local config takes precedence (project-specific settings)
- Global fallback for defaults
- JSON format for broad compatibility

### 6. Module Structure
**Decision:**
```
src/
  cli/          # Commander.js setup
  config/       # Config loading and validation
  parser/       # SQL parsing
  model/        # Intermediate representation (IR)
  layout/       # Table positioning algorithm
  renderer/     # ASCII/Unicode rendering
  ui/           # Blessed TUI components
```

**Rationale:**
- Clear separation of concerns
- Each module testable in isolation
- Easy to swap implementations (e.g., different DB parsers)
- Follows established Node.js patterns

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Complex SQL schemas may not parse correctly | Start with SQLite subset, add tests incrementally |
| Layout algorithm may produce poor arrangements | Provide `--layout manual` option for future enhancement |
| Terminal color support inconsistent | Always offer `--color off` fallback |
| Large schemas (100+ tables) exceed screen | Render in rows with clear visual separation |

## Open Questions

1. Should the tool support multiple output formats (plain text, JSON IR, HTML)?
2. How to handle circular foreign key references in layout?
3. Should we support inline comments in SQL parsing?
