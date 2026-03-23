## 1. Modify TableRenderer for PK/FK colors

- [x] 1.1 Add color constants for PK (light green) and FK (light blue) in table-renderer.js
- [x] 1.2 Update `render()` method to wrap PK column names in green color codes when color enabled
- [x] 1.3 Update `render()` method to wrap FK column names in blue color codes when color enabled
- [x] 1.4 Ensure PK+FK columns use PK color (green) as precedence

## 2. Modify ERDRenderer for vertical padding

- [x] 2.1 Update `formatOutput()` method to add 2 newlines before the diagram
- [x] 2.2 Update `formatOutput()` method to add 2 newlines after the diagram

## 3. Pass color enabled flag to TableRenderer

- [x] 3.1 Update ERDRenderer constructor to accept and store color enabled flag
- [x] 3.2 Pass color enabled flag to TableRenderer when calling render()

## 4. Test and verify

- [x] 4.1 Run `npm start -f sample/sqlite-schema.sql` and verify PK columns are green
- [x] 4.2 Run `npm start -f sample/sqlite-schema.sql` and verify FK columns are blue
- [x] 4.3 Run with `--color off` and verify no colors applied
- [x] 4.4 Verify vertical padding (2 empty lines before/after) in output