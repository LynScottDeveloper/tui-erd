# TUI-ERD

Terminal ER Diagram Generator - Parse SQL schemas and render Entity-Relationship diagrams directly in your terminal.

## Installation

```bash
npm install -g tui-erd
```

Or run locally:

```bash
npm install
npm start -- --file schema.sql
```

## Usage

```bash
tui-erd --file schema.sql --type sqlite
```

### CLI Options

| Flag | Description | Default |
|------|-------------|---------|
| `-f, --file <path>` | Path to SQL schema file | Required |
| `-t, --type <type>` | Database type (sqlite) | sqlite |
| `--color <on\|off>` | Enable/disable colors | on |
| `--theme <theme>` | Color theme (dark, light) | dark |
| `--max-width <cols>` | Maximum width in columns | 80 |
| `--layout <type>` | Layout type (auto) | auto |

## Configuration File

Create `.tui-erd.config.json` in your project directory or home directory:

```json
{
  "maxWidth": 80,
  "color": true,
  "theme": "dark",
  "layout": "auto"
}
```

Config file resolution order:
1. Local project directory
2. User home directory

CLI flags override config file values.

## Example

Input SQL file (`schema.sql`):
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL
);

CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    total DECIMAL(10, 2) NOT NULL
);
```

Output:
```
+------------+  +------------+
| USERS       |  | ORDERS      |
+------------+  +------------+
| * id         |  | * id          |
| username     |  | user_id (FK)  |
| email        |  | total         |
+------------+  +------------+
```

## Features

- Parse SQLite CREATE TABLE statements
- Extract columns, types, primary keys, and foreign keys
- Automatic table layout respecting width constraints
- Color-coded primary keys (*) and foreign keys (FK)
- ASCII box-drawing characters
- Configurable themes (dark/light)
- Config file support with CLI override

## Development

```bash
npm install
npm test
```

## License

MIT
