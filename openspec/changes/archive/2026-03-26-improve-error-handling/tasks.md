## 1. Import validateIR

- [x] 1.1 Import validateIR from src/model in render-action.ts

## 2. Add Schema Validation

- [x] 2.1 Call validateIR(ir) after parseSql() completes
- [x] 2.2 Wrap validateIR call in try-catch with error message "Schema validation failed: [message]"

## 3. Add Empty Table Check

- [x] 3.1 Add check after validation: if (!ir.tables || ir.tables.length === 0) display "No tables found in schema." and exit with code 0

## 4. Wrap Layout in Try-Catch

- [x] 4.1 Wrap layoutEngine.getBestLayout() and layoutEngine.layout() in try-catch
- [x] 4.2 Display "Failed to layout diagram: [error message]" on exception

## 5. Wrap Render in Try-Catch

- [x] 5.1 Wrap renderer.render() in try-catch
- [x] 5.2 Display "Failed to render diagram: [error message]" on exception

## 6. Add Outer Try-Catch

- [x] 6.1 Wrap entire execute() logic in outer try-catch
- [x] 6.2 Display "Unexpected error: [error message]" for any uncaught exceptions

## 7. Update Tests

- [x] 7.1 Add mock for validateIR in render-action test file
- [x] 7.2 Add test for empty tables scenario
- [x] 7.3 Add test for validation error scenario
- [x] 7.4 Update existing test to mock validateIR call

## 8. Verify All Tests Pass

- [x] 8.1 Run npm test to ensure all tests pass (134 tests passing)
