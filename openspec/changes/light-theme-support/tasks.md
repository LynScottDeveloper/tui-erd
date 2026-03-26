## 1. Config Updates

- [ ] 1.1 Add invert to Config interface in `src/types/index.ts`
- [ ] 1.2 Add invert to DEFAULT_CONFIG in `src/config/index.ts` with default value `false` (dark theme)
- [ ] 1.3 Add invert to config file loading in `src/config/index.ts`

## 2. CLI Parser Updates

- [ ] 2.1 Add `--invert` / `-i` option to Commander in `src/cli/parser.ts`
- [ ] 2.2 Add invert property to CLIOptions interface in `src/cli/parser.ts`
- [ ] 2.3 Update help text in `src/utils/help.ts` to show invert option

## 3. Invert Color Implementation

- [ ] 3.1 Update ERDRenderer to check `invert` flag for color scheme
- [ ] 3.2 Implement light theme colors (white bg, black text ANSI 30)
- [ ] 3.3 Keep PK/FK highlight colors in light theme (green/magenta)
- [ ] 3.4 Keep relationship line colors in light theme

## 4. Renderer Updates

- [ ] 4.1 Pass invert to ERDRenderer in `src/cli/actions/render-action.ts`
- [ ] 4.2 Update ERDRenderer to use invert-aware colors for borders/text
- [ ] 4.3 Verify PK/FK highlights keep colors in light theme
- [ ] 4.4 Verify relationship lines keep colors in light theme

## 5. Color Disabled Handling

- [ ] 5.1 Ensure --color=false uses default terminal color regardless of invert
- [ ] 5.2 Test dark theme with --color=false
- [ ] 5.3 Test light theme with --color=false

## 6. Testing

- [ ] 6.1 Test default theme (dark/invert=false) renders correctly
- [ ] 6.2 Test --invert=false renders correctly
- [ ] 6.3 Test --invert=true renders with white background and black text
- [ ] 6.4 Test -i shorthand works
- [ ] 6.5 Verify PK highlight colors in dark theme
- [ ] 6.6 Verify PK highlight colors in light theme
- [ ] 6.7 Verify FK highlight colors in dark theme
- [ ] 6.8 Verify FK highlight colors in light theme
- [ ] 6.9 Verify relationship line colors in both modes
- [ ] 6.10 Verify --help shows -i, --invert option