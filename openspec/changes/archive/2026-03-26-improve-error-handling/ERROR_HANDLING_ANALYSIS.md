# Error Handling Analysis: tui-erd

## Overview

This document analyzes how the tui-erd application handles invalid or malformed input schema files.

---

## Error Handling Mechanisms

### 1. **File-Level Errors** (Explicit Error Messages)

These errors are caught and explicitly reported to the user with error messages:

#### 1.1 File Not Found

```
Error: File not found: /path/to/file.sql
Process exits with code 1
```

- **When**: File path doesn't exist
- **How**: `fs.existsSync()` check in `render-action.ts`
- **User Experience**: User gets clear error message and application terminates

#### 1.2 File Read Error

```
Error: Failed to read file: [system error message]
Process exits with code 1
```

- **When**: File exists but can't be read (permissions, encoding issues, etc.)
- **How**: Try-catch block in `render-action.ts` around `fs.readFileSync()`
- **User Experience**: User gets error message with details about what went wrong

#### 1.3 Unsupported Database Type

```
Error: Unsupported database type: [type]. Supported: sqlite, mysql, postgres, oracle, sqlserver, mariadb
Process exits with code 1
```

- **When**: User specifies a database type with `-t` flag that isn't recognized
- **How**: `isNotSupported()` check in `render-action.ts`
- **User Experience**: User gets list of supported types

#### 1.4 SQL Parsing Error

```
Error: SQL parsing error: [parser error message]
Process exits with code 1
```

- **When**: Parser throws an exception (rare - see below)
- **How**: Try-catch block around `parseSql()` in `render-action.ts`
- **User Experience**: User gets error message with parsing details

---

### 2. **Silent Handling / Graceful Degradation** (No Error Messages)

These scenarios don't produce errors but may result in degraded output:

#### 2.1 Empty Schema (No Tables)

```
Output: "No tables found in schema."
Process exits with code 0 (success)
```

- **When**: Schema file has no valid CREATE TABLE statements
- **How**: Check in `ERDRenderer.render()`: `if (!tables || tables.length === 0)`
- **Examples**:
  - Empty file
  - File with only comments
  - File with invalid syntax
- **User Experience**: User gets a single-line message, application succeeds

#### 2.2 Invalid Column Definitions

**Silent Skip - No Error**

- **When**: A column definition doesn't match expected regex patterns
- **How**: Parser uses regex matching in `parseColumn()` callbacks. If no match, returns `null` and column is skipped
- **Code Location**: Each adapter's `parseColumn()` method
- **Example**:
  ```sql
  CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    ??? INVALID COLUMN ???,   -- This line is silently skipped
    name TEXT
  );
  ```
  **Result**: Table created with only `id` and `name` columns

#### 2.3 Unknown Field Types

**Accepted As-Is**

- **When**: Column type is not a recognized SQL type
- **How**: No type validation exists. Parser just captures whatever is there
- **Example**:
  ```sql
  CREATE TABLE custom (
    id CUSTOMTYPE PRIMARY KEY,
    name UNKNOWNTYPE
  );
  ```
  **Result**: Creates table with columns `id: CUSTOMTYPE` and `name: UNKNOWNTYPE`. No validation or warning.

#### 2.4 Random Text / Invalid Syntax

**Silent Ignore**

- **When**: Text doesn't match SQL CREATE TABLE pattern
- **How**: `parseTableName()` uses regex to find CREATE TABLE statements. Non-matching text is ignored
- **Example**:

  ```sql
  This is random text
  SELECT * FROM something;
  BLAH BLAH BLAH;

  CREATE TABLE valid (
    id INTEGER PRIMARY KEY
  );
  ```

  **Result**: Random text is ignored, valid table is parsed

#### 2.5 Unknown Tokens / Invalid Constraints

**Silent Ignore**

- **When**: Constraint or keyword isn't recognized by the parser
- **How**: Parser only looks for specific patterns (PRIMARY KEY, FOREIGN KEY, UNIQUE, INDEX, etc.)
- **Example**:
  ```sql
  CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name TEXT UNKNOWN_CONSTRAINT VALUE,
    WEIRD_KEYWORD (id)
  );
  ```
  **Result**:
  - Recognized parts are parsed (id, name)
  - UNKNOWN_CONSTRAINT and WEIRD_KEYWORD are silently skipped
  - Table is created successfully

#### 2.6 Missing or Unknown Fields

**Silent Skip**

- **When**: Column definition is malformed
- **How**: Regex patterns look for `name TYPE` structure. If it doesn't match, returns `null` and is skipped
- **Example**:
  ```sql
  CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    missing_type,           -- No type specified - silently skipped
    CONSTRAINT pk PRIMARY KEY (id),  -- Recognized and handled
    name TEXT
  );
  ```
  **Result**: Creates table with only `id` and `name`, `missing_type` is ignored

#### 2.7 Malformed Foreign Keys

**Silent Ignore or Partial Parse**

- **When**: FOREIGN KEY syntax is incorrect
- **How**: Regex pattern: `/FOREIGN\s+KEY\s*\(\s*([^)]+)\s*\)\s*REFERENCES\s+/i`
- **Example**:
  ```sql
  CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    user_id INTEGER FOREIGN KEY INVALID,      -- Doesn't match pattern - skipped
    product_id INTEGER REFERENCES products,   -- Matches partially but incomplete - parsed as best effort
    FOREIGN KEY (customer_id) REFERENCES     -- No target - regex won't match - skipped
  );
  ```
  **Result**:
  - Invalid inline FK is skipped
  - Partial FK might be parsed incorrectly or skipped
  - Incomplete FOREIGN KEY constraint is skipped

---

## Error Handling Flow Diagram

```
Input File
    ↓
[Check file exists?] → NO → Error: "File not found" → Exit(1)
    ↓ YES
[Try to read file] → ERROR → Error: "Failed to read file" → Exit(1)
    ↓ SUCCESS
[Validate database type] → INVALID → Error: "Unsupported database type" → Exit(1)
    ↓ VALID
[Parse SQL] → THROWS → Error: "SQL parsing error" → Exit(1)
    ↓ SUCCESS
[Parse statements/tables]
    ↓
    ├─ For each statement:
    │   ├─ Match CREATE TABLE pattern → NO → SKIP (silent)
    │   ├─ YES → Extract table name
    │   ├─ Parse table body:
    │   │   └─ For each column/constraint:
    │   │       ├─ Match known pattern (PRIMARY KEY, FOREIGN KEY, etc.)
    │   │       ├─ YES → PARSE
    │   │       ├─ NO → SKIP (silent)
    │   │       └─ If column parse fails → SKIP (silent)
    │   └─ Create Table object (even with partial data)
    ↓
[Check if any tables parsed]
    ├─ YES → Continue to layout and rendering
    └─ NO → Output: "No tables found in schema." → Exit(0)
    ↓
[Layout tables] → [Render diagram] → [Output to stdout]
```

---

## Detailed Scenarios and Outcomes

### Scenario 1: Completely Empty File

```
Input:
(empty file or whitespace only)

Output:
No tables found in schema.

Exit Code: 0 ✓
Error Shown: No
```

### Scenario 2: File with Only Comments

```
Input:
-- This is a comment
-- Another comment
/* Block comment */

Output:
No tables found in schema.

Exit Code: 0 ✓
Error Shown: No
```

### Scenario 3: Random Text

```
Input:
SELECT * FROM users;
UPDATE products SET price = 100;
BLAH BLAH RANDOM TEXT;

Output:
No tables found in schema.

Exit Code: 0 ✓
Error Shown: No
```

### Scenario 4: Valid Table + Invalid Syntax

```
Input:
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  name TEXT
);

INVALID SYNTAX HERE;
@@@ MORE GARBAGE @@@;

Output:
[ERD with users table]

Exit Code: 0 ✓
Error Shown: No (invalid syntax before/after is ignored)
```

### Scenario 5: Table with Unknown Field Types

```
Input:
CREATE TABLE users (
  id CUSTOMTYPE PRIMARY KEY,
  name UNKNOWNTYPE
);

Output:
[ERD showing table with columns: id (CUSTOMTYPE), name (UNKNOWNTYPE)]

Exit Code: 0 ✓
Error Shown: No (unknown types are accepted as-is)
```

### Scenario 6: Malformed Columns

```
Input:
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  MISSING_TYPE,
  name TEXT
);

Parsed As:
Table: users
  - id: INTEGER
  - name: TEXT

Exit Code: 0 ✓
Error Shown: No (malformed columns are silently skipped)
```

### Scenario 7: Missing Foreign Key Target

```
Input:
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  user_id INTEGER REFERENCES,  -- No table specified
  status TEXT
);

Parsed As:
Table: orders
  - id: INTEGER
  - user_id: INTEGER (no foreign key relationship)
  - status: TEXT

Exit Code: 0 ✓
Error Shown: No
```

### Scenario 8: Invalid Database Type Flag

```
Input:
tui-erd -f schema.sql -t invalid_db

Output:
Error: Unsupported database type: invalid_db. Supported: sqlite, mysql, postgres, oracle, sqlserver, mariadb

Exit Code: 1 ✗
Error Shown: Yes
```

### Scenario 9: File Doesn't Exist

```
Input:
tui-erd -f /nonexistent/file.sql

Output:
Error: File not found: /nonexistent/file.sql

Exit Code: 1 ✗
Error Shown: Yes
```

---

## Parser Behavior Summary

| Issue               | Handling           | Visibility   | Valid IR?   |
| ------------------- | ------------------ | ------------ | ----------- |
| File not found      | Explicit error     | YES (Error)  | ✗           |
| File read error     | Explicit error     | YES (Error)  | ✗           |
| Unsupported DB type | Explicit error     | YES (Error)  | ✗           |
| Empty file          | Graceful           | Message only | ✓ (empty)   |
| No valid tables     | Graceful           | Message only | ✓ (empty)   |
| Invalid column      | Silent skip        | NO           | ✓ (partial) |
| Unknown type        | Accept as-is       | NO           | ✓ (partial) |
| Invalid syntax      | Silent ignore      | NO           | ✓ (partial) |
| Unknown tokens      | Silent ignore      | NO           | ✓ (partial) |
| Malformed FK        | Silent ignore/skip | NO           | ✓ (partial) |
| Missing fields      | Silent skip        | NO           | ✓ (partial) |

---

## Important Notes

### 1. **No Data Validation**

The parser does NOT validate:

- Whether field types are valid SQL types
- Whether foreign key targets exist
- Whether primary keys actually reference defined columns
- Whether constraints are semantically correct

### 2. **Lenient Parsing**

The parser is intentionally lenient:

- It uses regex patterns to extract what it can
- If something doesn't match, it's skipped silently
- This means partial/malformed schemas can still produce output

### 3. **No Validation Function Used**

The `validateIR()` function exists in `src/model/index.ts` but is **NOT currently used** in the rendering pipeline. This would catch:

- Missing table names
- Missing columns arrays
- Missing column names or types

### 4. **Error Propagation**

Errors in the rendering stage (LayoutEngine, ERDRenderer) will **NOT** be caught and will crash the application with a stack trace (unhandled exceptions).

---

## Minimal Recommendations for Robust Error Handling

Keep it simple. These are the essential changes to prevent crashes and show helpful messages.

---

### 1. **Update render-action.ts (Only Change Needed)**

**Just wrap everything in try-catch and add meaningful messages:**

```typescript
export const renderAction = {
  name: "render",
  execute(opts: CLIOptions): void {
    try {
      const colorValue = parseBooleanValue(opts.color);
      const statsValue = parseBooleanValue(opts.stats);
      const invertValue = parseBooleanValue(opts.invert);

      const cliArgs = {
        maxWidth: opts.maxWidth ? parseInt(opts.maxWidth, 10) : undefined,
        color: colorValue,
        stats: statsValue,
        layout: (["spaced", "compact", "detail"].includes(opts.layout || "")
          ? opts.layout
          : "spaced") as "spaced" | "compact" | "detail",
        debug: opts.debug,
        invert: invertValue,
      };

      const config = loadConfig(cliArgs);

      const filePath = path.resolve(opts.file);
      if (!fs.existsSync(filePath)) {
        error(`File not found: ${filePath}`);
      }

      if (!SUPPORTED_DATABASES.includes(opts.type)) {
        error(
          `Unsupported database type: ${opts.type}. Supported: ${SUPPORTED_DATABASES.join(", ")}`,
        );
      }

      let sqlContent: string;
      try {
        sqlContent = fs.readFileSync(filePath, "utf-8");
      } catch (err) {
        error(`Failed to read file: ${(err as Error).message}`);
      }

      let ir;
      try {
        ir = parseSql(sqlContent, { dbType: opts.type as any });
      } catch (err) {
        error(`SQL parsing error: ${(err as Error).message}`);
      }

      // ⭐ NEW: Check for empty result
      if (!ir.tables || ir.tables.length === 0) {
        console.log("No tables found in schema.");
        return; // Exit gracefully instead of crashing
      }

      const layoutEngine = new LayoutEngine({
        maxWidth: config.maxWidth,
        random: parseBooleanValue(opts.random),
        layout: config.layout,
      });

      // ⭐ NEW: Wrap layout in try-catch
      let positions, grid;
      try {
        const result =
          parseBooleanValue(opts.random) !== false
            ? layoutEngine.getBestLayout(ir.tables)
            : layoutEngine.layout(ir.tables);
        positions = result.positions;
        grid = result.grid;
      } catch (err) {
        error(`Failed to layout diagram: ${(err as Error).message}`);
      }

      // ⭐ NEW: Wrap render in try-catch
      let output;
      try {
        const renderer = new ERDRenderer({
          color: config.color,
          stats: config.stats,
          debug: config.debug,
          layout: config.layout,
          invert: config.invert,
        });
        output = renderer.render(ir.tables, positions, grid, {
          dbType: opts.type,
        });
      } catch (err) {
        error(`Failed to render diagram: ${(err as Error).message}`);
      }

      console.log(output);
    } catch (err) {
      // Catch any unexpected errors and exit gracefully
      error(`Unexpected error: ${(err as Error).message}`);
    }
  },
};
```

---

### 2. **Use validateIR() Function (Already Exists)**

**File**: `src/model/index.ts`

The validation function already exists but is unused. Call it after parsing:

```typescript
import { validateIR } from "../../model";

let ir;
try {
  ir = parseSql(sqlContent, { dbType: opts.type as any });
} catch (err) {
  error(`SQL parsing error: ${(err as Error).message}`);
}

// ⭐ NEW: Validate the result
try {
  validateIR(ir);
} catch (err) {
  error(`Schema validation failed: ${(err as Error).message}`);
}

if (!ir.tables || ir.tables.length === 0) {
  console.log("No tables found in schema.");
  return;
}
```

---

### 3. **That's It**

That's the minimal implementation needed:

1. ✅ Wrap risky operations in try-catch (file I/O, parsing, layout, render)
2. ✅ Call existing `validateIR()` function
3. ✅ Check for empty tables before rendering
4. ✅ Use existing `error()` function to exit gracefully with messages

**Result:**

- App won't crash on unexpected errors
- User gets helpful error messages
- Exits with code 1 on failure, 0 on success
- Simple, clean, easy to understand

---

## Comparison

**Before (Current)**

- Unhandled errors can crash the app
- No validation of parsed data
- No error handling for layout/render stage

**After (Minimal)**

- All risky operations wrapped in try-catch
- Parsed data is validated
- Layout and render errors are caught and reported
- Empty schemas show helpful message and exit gracefully

**Code Changes:**

- Only file: `src/cli/actions/render-action.ts`
- Lines added: ~30
- Complexity: Minimal
- Time to implement: 10 minutes

---

## Example: What Gets Parsed Successfully

```sql
-- Comments are ignored
-- Random text is ignored

CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  BADCOLUMN,                          -- Silently skipped
  name TEXT UNKNOWNCONSTRAINT,        -- Parsed as TEXT, constraint ignored
  email TEXT UNIQUE
);

CREATE TABLE posts (
  id INTEGER PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),  -- Parsed with FK
  FOREIGN KEY (notexist) REFERENCES other(col),  -- Silently skipped (FK not found)
  title TEXT,
  content WEIRDTYPE                   -- Parsed as WEIRDTYPE (no validation)
);

@@@ GARBAGE @@@    -- Silently ignored
```

**Result**: Two tables (users, posts) with partial data, no errors, application succeeds.
