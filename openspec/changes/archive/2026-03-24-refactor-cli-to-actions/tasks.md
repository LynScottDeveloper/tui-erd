## 1. Create CLI action infrastructure

- [x] 1.1 Create src/cli/parser.ts with CLI argument parsing (handles ALL options)
- [x] 1.2 Create src/cli/actions/index.ts with action dispatcher
- [x] 1.3 Create src/cli/actions/help-action.ts for help display (-h, --help, /?)
- [x] 1.4 Create src/cli/actions/render-action.ts for ERD rendering (-f, --file)
- [x] 1.5 Create src/cli/actions/type-action.ts for database type (-t, --type)
- [x] 1.6 Create src/cli/actions/color-action.ts for color option (-c, --color)
- [x] 1.7 Create src/cli/actions/stats-action.ts for stats option (-s, --stats)
- [x] 1.8 Create src/cli/actions/theme-action.ts for theme option (--theme)
- [x] 1.9 Create src/cli/actions/max-width-action.ts for max-width option (--max-width)
- [x] 1.10 Create src/cli/actions/layout-action.ts for layout option (--layout)
- [x] 1.11 Create src/cli/index.ts to export CLI runner

## 2. Refactor index.ts to use CLI actions

- [x] 2.1 Simplify src/index.ts main() to use CLI runner
- [x] 2.2 Remove inline logic from main()

## 3. Verify functionality

- [x] 3.1 Build the project
- [x] 3.2 Verify -h flag works correctly
- [x] 3.3 Verify --help flag works correctly
- [x] 3.4 Verify /? flag works correctly
- [x] 3.5 Verify ERD rendering still works with valid SQL file
- [x] 3.6 Verify -t, --type option works
- [x] 3.7 Verify -c, --color option works
- [x] 3.8 Verify -s, --stats option works
- [x] 3.9 Verify --theme option works
- [x] 3.10 Verify --max-width option works
- [x] 3.11 Verify --layout option works
