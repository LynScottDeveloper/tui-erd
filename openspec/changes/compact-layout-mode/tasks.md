## 1. Type Updates

- [ ] 1.1 Add `layoutMode` property to LayoutOptions interface in `src/types/index.ts`
- [ ] 1.2 Update Config interface to include layoutMode in `src/config/index.ts`

## 2. CLI Parser Updates

- [ ] 2.1 Update --layout option to accept `spaced` and `compact` values in `src/cli/parser.ts`
- [ ] 2.2 Add layoutMode to CLIOptions interface in `src/cli/parser.ts`

## 3. Help Text Updates

- [ ] 3.1 Update help text to show `--layout` option with spaced/compact values in `src/utils/help.ts`

## 4. Layout Engine Implementation

- [ ] 4.1 Update LayoutEngine constructor to accept layoutMode option in `src/layout/layout-engine.ts`
- [ ] 4.2 Implement spaced mode: remove horizontal padding, use full width
- [ ] 4.3 Implement compact mode: reduce spacing without overlapping

## 5. Integration

- [ ] 5.1 Pass layoutMode from CLI to LayoutEngine in `src/cli/actions/render-action.ts`

## 6. Testing

- [ ] 6.1 Test default layout (spaced) renders from column 0 to maxWidth
- [ ] 6.2 Test --layout=spaced works same as default
- [ ] 6.3 Test --layout=compact reduces spacing
- [ ] 6.4 Verify --help shows new layout option values
