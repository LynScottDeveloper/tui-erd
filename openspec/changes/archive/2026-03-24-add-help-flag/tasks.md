## 1. Modify CLI to add help flag

- [x] 1.1 Update Commander program setup to add `-h, --help` option explicitly
- [x] 1.2 Implement custom help output function with formatted table
- [x] 1.3 Add support for `/?` Windows-style help trigger
- [x] 1.4 Implement exclusive help behavior - ignore all other params when help is shown
- [x] 1.5 Test that `-h` and `--help` flags display help information

## 2. Verify help output content

- [x] 2.1 Verify help displays app description, version, and author
- [x] 2.2 Verify help displays all options with short and long forms
- [x] 2.3 Verify help includes usage example

## 3. Verify exclusive help behavior

- [x] 3.1 Verify `/?` triggers help display
- [x] 3.2 Verify `-h` with other flags shows help only
- [x] 3.3 Verify `--help` with other flags shows help only
