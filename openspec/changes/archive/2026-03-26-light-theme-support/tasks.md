## 1. Config Updates

- [x] 1.1 Add invert to Config interface in `src/types/index.ts`
- [x] 1.2 Add invert to DEFAULT_CONFIG in `src/config/index.ts` with default value `false` (dark theme)
- [x] 1.3 Add invert to config file loading in `src/config/index.ts`
- [x] 1.4 Remove deprecated `theme` property from Config, DEFAULT_CONFIG, and validation

## 2. CLI Parser Updates

- [x] 2.1 Add `--invert` / `-i` option to Commander in `src/cli/parser.ts`
- [x] 2.2 Add invert property to CLIOptions interface in `src/cli/parser.ts`
- [x] 2.3 Update help text in `src/utils/help.ts` to show invert option
- [x] 2.4 Remove deprecated `--theme` option from Commander and CLIOptions
- [x] 2.5 Remove `--theme` from help text

## 3. Invert Color Implementation

- [x] 3.1 Update ERDRenderer to check `invert` flag for color scheme
- [x] 3.2 Implement light theme colors (white bg, black text ANSI 30)
- [x] 3.3 Keep PK/FK highlight colors in light theme (green/blue)
- [x] 3.4 Keep relationship line colors in light theme

## 4. Renderer Updates

- [x] 4.1 Pass invert to ERDRenderer in `src/cli/actions/render-action.ts`
- [x] 4.2 Update ERDRenderer to use invert-aware colors for borders/text
- [x] 4.3 Verify PK/FK highlights keep colors in light theme
- [x] 4.4 Verify relationship lines keep colors in light theme
- [x] 4.5 Remove deprecated `theme` from ERDRenderer options

## 5. Color Disabled Handling

- [x] 5.1 Ensure --color=false uses default terminal color regardless of invert
- [x] 5.2 Test dark theme with --color=false
- [x] 5.3 Test light theme with --color=false

## 6. Testing

- [x] 6.1 Test default theme (dark/invert=false) renders correctly
- [x] 6.2 Test --invert=false renders correctly
- [x] 6.3 Test --invert=true renders with white background and black text
- [x] 6.4 Test -i shorthand works
- [x] 6.5 Verify PK highlight colors in dark theme
- [x] 6.6 Verify PK highlight colors in light theme
- [x] 6.7 Verify FK highlight colors in dark theme
- [x] 6.8 Verify FK highlight colors in light theme
- [x] 6.9 Verify relationship line colors in both modes
- [x] 6.10 Verify --help shows -i, --invert option

## 7. Cleanup

- [x] 7.1 Remove `--theme` from README.md
- [x] 7.2 Update README.md feature list and examples to use `--invert`
- [x] 7.3 Update config tests to remove theme references
- [x] 7.4 Remove theme from ConfigSchema and getConfigSchema()
