# TUI-ERD

A Terminal UI Entity-Relationship Diagram generator that visualizes SQL database schemas in your terminal.

## Features

- **Multi-DB Support**: Generate ERD diagrams from SQLite databases (with support for additional databases via flags)
- **Interactive Terminal Rendering**: Color-coded, ASCII-based ERD visualization
- **Multiple Layout Options**:
  - `horizontal`: Tables arranged horizontally
  - `vertical`: Tables arranged vertically
  - `grid`: Grid-based layout with automatic spacing
- **Theme Support**: Toggle between dark and light themes
- **Custom Width Control**: Set maximum diagram width with `--max-width` flag
- **Relationship Lines**: Visual connectors showing table relationships with cardinality indicators
- **Cardinality Display**: Clear notation of relationship types (1:1, 1:N, M:N)

## Installation

```bash
npm install -g tui-erd
```

## Usage

```bash
tui-erd --help
```

### Basic Usage

```bash
# Generate ERD from SQL schema file
tui-erd -f sample/sqlite-schema.sql

# Generate with color support
tui-erd -f sample/sqlite-schema.sql --color

# Use dark theme
tui-erd -f sample/sqlite-schema.sql --theme dark

# Set custom width
tui-erd -f sample/sqlite-schema.sql --max-width 100

# Specify database type (default: sqlite)
tui-erd -f sample/sqlite-schema.sql --type sqlite
```

### Command Line Options

| Option                  | Short | Description                                              |
| ----------------------- | ----- | -------------------------------------------------------- |
| `-f, --file <path>`     | `-f`  | Path to SQL schema file                                  |
| `-t, --type <type>`     | `-t`  | Database type: sqlite, mysql, postgres (default: sqlite) |
| `--color <on\|off>`     | -     | Enable/disable color output                              |
| `--theme <theme>`       | -     | Theme: dark or light                                     |
| `--max-width <columns>` | -     | Maximum diagram width in columns                         |
| `--layout <type>`       | -     | Layout type: auto (default)                              |
| `-V, --version`         | -     | Output version number                                    |
| `-h, --help`            | -     | Show help message                                        |

## Examples

### SQLite Schema Example

The following SQL schema defines a simple e-commerce database with users, orders, products, and order_items tables:

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INTEGER DEFAULT 0
);

CREATE TABLE order_items (
    id INTEGER PRIMARY KEY,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);
```

**Generated ERD Output:**

```
      +------------+                                       +--------------+
      | USERS      |                                       | ORDERS       |
      +------------+                                       +--------------+
      | * id       |-<-----------------+               +-->| * id         |
      | username   |                   +---------------|--*| user_id (FK) |
      | email      |                user_id            |   | total        |
      | created_at |                                   |   | status       |
      +------------+                                   |   | created_at   |
                                                       |   +--------------+
                                                       |
                                                       |
                                                       |
      +------------+                                   |   +-----------------+
      | PRODUCTS   |                                   |   | ORDER_ITEMS     |
      +------------+                                   |   +-----------------+
      | * id       |-<-----------------+               |   | * id            |
      | name       |                   |               +--*| order_id (FK)   |
      | price      |                   +------------------*| product_id (FK) |
      | stock      |              product_id               | quantity        |
      +------------+                                       | price           |
                                                           +-----------------+
```

This diagram shows:

- **Users** are related to **Orders** (1:N relationship)
- **Orders** are related to **Order Items** (1:N relationship)
- **Products** are related to **Order Items** (1:N relationship)
- Primary keys are marked with `*`
- Foreign key relationships are shown with `(FK)` labels

## Architecture

### Modules

- **Parser** (`src/parser/`): Parses SQL schemas and extracts table/relationship information
- **Layout** (`src/layout/`): Arranges tables and relationships in specified layout patterns
- **Renderer** (`src/renderer/`): Renders the ERD diagram with ASCII art and styling

### Components

```
src/
├── index.js          # CLI entry point
├── parser/           # SQL schema parsing
│   └── parser.js     # Parse SQL and extract entities
├── layout/           # Layout algorithms
│   ├── grid.js       # Grid-based layout
│   ├── horizontal.js # Horizontal arrangement
│   └── vertical.js   # Vertical arrangement
└── renderer/         # Rendering logic
    └── renderer.js   # Generate ASCII art output
```

## Sample Databases

The `sample/` directory contains example SQL schemas for testing:

- `sqlite-schema.sql`: SQLite e-commerce schema (users, orders, products, order_items)
- `postgres-schema.sql`: PostgreSQL multi-tenant schema (tenants, roles, users, refresh_tokens, files, logs, mails)

```bash
# Test with SQLite sample schema
tui-erd sample/sqlite-schema.sql

# Test with PostgreSQL sample schema
tui-erd sample/postgres-schema.sql --type postgres
```

## License

MIT License
