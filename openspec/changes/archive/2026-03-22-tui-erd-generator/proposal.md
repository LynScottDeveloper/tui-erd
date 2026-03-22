## Why

Developers and database administrators often need to quickly visualize SQL database schemas without leaving the terminal. Existing ERD tools require GUI applications or online services. A CLI-based ERD generator enables rapid schema inspection, documentation, and understanding directly in the development workflow.

## What Changes

- New CLI tool `tui-erd` that parses SQL schema files and renders ASCII/Unicode/emojis ER diagrams in the terminal
- Config file support (`.tui-erd.config.json`) with precedence over CLI flags
- SQL parser producing a structured intermediate representation (IR) of tables, columns, primary keys, and foreign keys
- Layout engine that automatically positions tables respecting 80-column width constraints
- Color/styling support with terminal fallbacks
- Initial support for SQLite schema files, designed for extensibility to other databases

## Capabilities

### New Capabilities
- `sql-parsing`: Parse SQLite CREATE TABLE statements to extract tables, columns, primary keys, and foreign keys into a structured IR
- `erd-rendering`: Render Entity-Relationship diagrams using ASCII/Unicode/emojis box-drawing characters with color-coded primary/foreign keys
- `layout-engine`: Automatically position table boxes in a readable layout within configurable width constraints (default 80 columns)
- `config-management`: Load and validate configuration from JSON files with CLI flag override support
- `cli-interface`: Command-line interface with flags for file input, database type, and display options

### Modified Capabilities
<!-- No existing capabilities being modified -->

## Impact

- New project: `/Users/lynsscott/Data/DevVibeCoding/tui-erd/`
- Dependencies: Commander.js (CLI), Blessed/Ink (TUI), Chalk (colors)
- No breaking changes to existing systems
