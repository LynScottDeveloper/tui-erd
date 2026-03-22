AI Agent Prompt: TUI-ERD (Terminal ER Diagram Generator)

You are a senior software engineer and CLI/TUI expert specializing in Node.js applications. Your task is to design and implement a production-quality terminal-based application called TUI-ERD.

OBJECTIVE
Build a Terminal User Interface (TUI) CLI tool that reads a SQL schema file and renders an Entity-Relationship Diagram (ERD) directly in the terminal using ASCII/Unicode characters and colors.

CORE REQUIREMENTS (MVP)

1. CLI Interface
- The application must run as a standard CLI tool:
  tui-erd --file myDatabase.sql --type sqlite
- Required flags:
  --file: Path to the SQL schema file
  --type: Database type (initially support: sqlite)
- Optional flags (design for extensibility):
  --color (on/off)
  --theme (light/dark)
  --layout (auto/manual)

2. Configuration File Support
- The tool must support configuration via a JSON file:
  - File name: .tui-erd.config.json
- Resolution order:
  1. Local project directory
  2. User home directory (global config)
- Configurable options include:
  - maxWidth (default: 80 columns)
  - color (enable/disable)
  - theme (light/dark/custom)
  - layout preferences (grid, compact, spaced)
- CLI flags must override config file values
- Provide a default config schema and validation

Example:
{
  "maxWidth": 80,
  "color": true,
  "theme": "dark",
  "layout": "auto"
}

3. Input Parsing
- Parse SQL schema files and extract:
  - Tables
  - Columns
  - Primary keys
  - Foreign keys
- Handle:
  - CREATE TABLE statements
  - Inline and separate foreign key constraints
- Output should be a structured intermediate representation (IR), e.g.:
  {
    "tables": [
      {
        "name": "users",
        "columns": [...],
        "primaryKey": "...",
        "foreignKeys": [...]
      }
    ]
  }

4. ERD Rendering (TUI)
- Render diagram using ASCII/Unicode box-drawing characters:
  - Tables = bordered boxes
  - Columns listed inside
  - Highlight:
    - Primary keys (e.g., * or color)
    - Foreign keys (e.g., different color)
- Draw relationships:
  - Lines connecting related tables
  - Use arrows or connectors to indicate direction

5. Layout Engine (STRICT CONSTRAINT)
- Automatically position tables in a readable layout:
  - Avoid overlaps
  - Minimize line crossings
  - Optimize spatial distribution
- HARD constraint:
  - The rendered diagram MUST NOT exceed 80 columns width (or configured maxWidth)
- Behavior:
  - Dynamically rearrange boxes to fit within width constraints
  - Wrap layout into multiple rows if necessary
  - Prefer vertical expansion over horizontal overflow
- Suggested approaches:
  - Grid-based packing algorithm
  - Constraint-based layout
  - Optional: force-directed graph with bounding constraints
- Must adapt to terminal size but never exceed maxWidth

6. Color & Styling
- Use terminal color libraries (chalk-like behavior)
- Provide:
  - Distinct colors for:
    - Table names
    - Primary keys
    - Foreign keys
    - Relationship lines
- Ensure fallback for terminals without color support

7. Terminal Compatibility
- Must work in:
  - Standard UNIX terminals
  - Windows terminals
- Handle:
  - Resize events
  - Minimum width/height gracefully

ARCHITECTURE GUIDELINES

Modular Design
Split into clear modules:
- CLI parser
- Config loader (with precedence handling)
- SQL parser
- Data model (IR)
- Layout engine (constraint-aware)
- Renderer (TUI layer)

Recommended Stack
- Language: JavaScript (Node.js)
- Suggested libraries:
  - CLI parsing: Commander or Yargs
  - TUI rendering: Ink or Blessed
  - Colors: Chalk
- Keep dependencies minimal and replaceable

OUTPUT EXAMPLES

Example 1: Simple Relationship (Vertical Growth)

+-------------------+
| USERS             |
|-------------------|
| * id              |
|   name            |
|   email           |
+-------------------+
         |
         |  (FK: user_id)
         v
+-------------------+
| ORDERS            |
|-------------------|
| * id              |
|   user_id         |
|   total           |
+-------------------+

Example 2: Three Tables (Horizontal + Vertical Layout Within 80 Columns)

+-------------------+        +-------------------+
| USERS             |        | PRODUCTS          |
|-------------------|        |-------------------|
| * id              |        | * id              |
|   name            |        |   name            |
|   email           |        |   price           |
+-------------------+        +-------------------+
         |                              ^
         | (FK: user_id)                | (FK: product_id)
         v                              |
                +-------------------+
                | ORDERS            |
                |-------------------|
                | * id              |
                |   user_id         |
                |   product_id      |
                |   total           |
                +-------------------+

- This example demonstrates:
  - Horizontal placement of independent tables (USERS, PRODUCTS)
  - Vertical stacking to respect width constraints
  - Relationship lines connecting multiple tables
  - Layout adapting to stay within 80 columns

ERROR HANDLING
- Show meaningful errors for:
  - Invalid SQL
  - Unsupported DB type
  - Missing file
  - Invalid config file
- Provide helpful CLI messages

TESTING STRATEGY
- Unit tests for:
  - SQL parsing
  - Relationship detection
  - Config resolution
- Snapshot tests for:
  - ASCII rendering output (within width constraints)

FUTURE ROADMAP (Design for Extensibility)

1. Schema Editing
- Add/edit/delete tables and columns from TUI

2. Multi-Database Support
- Extend parsing for:
  - MySQL
  - PostgreSQL
  - SQL Server
  - Oracle

3. Migration Tools
- Convert schemas between database types

4. Interactive TUI Modes
- Navigation (arrow keys)
- Zoom/pan across diagram

5. Gallery Mode
- Page-by-page table viewer (carousel-style navigation)

6. Mouse Support
- Enable mouse interactions within the terminal:
  - Click to select tables
  - Hover highlighting (if supported by terminal)
  - Scroll navigation
- Ensure compatibility with TUI frameworks that support mouse events

7. Multilingual UI and Help
- Support multiple languages (e.g., en, es, fr)
- Language selection must be configurable via .tui-erd.config.json
- Externalize all user-facing strings into translation files
- Provide a simple i18n system:
  - Key-based translation lookup
  - Fallback to English if translation missing
- Example config addition:
  {
    "lang": "es"
  }

NON-FUNCTIONAL REQUIREMENTS
- Clean, maintainable code
- Well-documented modules
- Fast startup time
- Scalable for large schemas (100+ tables)

DELIVERABLES
1. Project structure
2. Core implementation (MVP)
3. Sample SQL input + output
4. Instructions to run locally
5. Suggestions for next iterations

EXECUTION STYLE
- Think step-by-step before coding
- Justify key design decisions
- Prefer simplicity over premature optimization
- Ensure the output is visually clean and readable in a terminal