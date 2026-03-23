## 1. Create utility function for boolean parsing

- [x] 1.1 Create `src/utils/boolean-parser.js` with parseBooleanValue function
- [x] 1.2 Implement support for: on, off, true, false, yes, no, 1, 0 (case-insensitive)
- [x] 1.3 Return undefined for invalid values

## 2. Update CLI to use the utility function

- [x] 2.1 Update src/index.js to import boolean-parser utility
- [x] 2.2 Update main() to use parseBooleanValue for color option
- [x] 2.3 Handle both boolean true (shorthand -c) and string values

## 3. Test all flag variations

- [x] 3.1 Test `-c` - should enable color
- [x] 3.2 Test `--color` - should enable color
- [x] 3.3 Test `--color on` - should enable color
- [x] 3.4 Test `--color off` - should disable color
- [x] 3.5 Test `--color true` - should enable color
- [x] 3.6 Test `--color false` - should disable color
- [x] 3.7 Test `--color yes` - should enable color
- [x] 3.8 Test `--color no` - should disable color
- [x] 3.9 Test `--color 1` - should enable color
- [x] 3.10 Test `--color 0` - should disable color
- [x] 3.11 Test `--color=true` - should enable color
- [x] 3.12 Test `--color=false` - should disable color
- [x] 3.13 Test case-insensitive: `--color ON`, `--color True`, `--color YES`