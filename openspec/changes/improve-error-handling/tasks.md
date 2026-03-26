## 1. Import validateIR

- [ ] 1.1 Import validateIR from src/model in render-action.ts

## 2. Add Schema Validation

- [ ] 2.1 Call validateIR(ir) after parseSql() completes
- [ ] 2.2 Wrap validateIR call in try-catch with error message "Schema validation failed: [message]"

## 3. Add Empty Table Check

- [ ] 3.1 Add check after validation: if (!ir.tables || ir.tables.length === 0) display "No tables found in schema." and exit with code 0

## 4. Wrap Layout in Try-Catch

- [ ] 4.1 Wrap layoutEngine.getBestLayout() and layoutEngine.layout() in try-catch
- [ ] 4.2 Display "Failed to layout diagram: [error message]" on exception

## 5. Wrap Render in Try-Catch

- [ ] 5.1 Wrap renderer.render() in try-catch
- [ ] 5.2 Display "Failed to render diagram: [error message]" on exception

## 6. Add Outer Try-Catch

- [ ] 6.1 Wrap entire execute() logic in outer try-catch
- [ ] 6.2 Display "Unexpected error: [error message]" for any uncaught exceptions

## 7. Verify Existing Tests Pass

- [ ] 7.1 Run npm test to ensure existing functionality not broken