## 1. Type Updates

- [x] 1.1 Add `layoutMode` property to LayoutOptions interface in `src/types/index.ts`
- [x] 1.2 Update Config interface to include layoutMode in `src/config/index.ts`

## 2. CLI Parser Updates

- [x] 2.1 Update --layout option to accept `spaced` and `compact` values in `src/cli/parser.ts`
- [x] 2.2 Add layoutMode to CLIOptions interface in `src/cli/parser.ts`

## 3. Help Text Updates

- [x] 3.1 Update help text to show `--layout` option with spaced/compact values in `src/utils/help.ts`

## 4. Layout Engine Implementation

- [x] 4.1 Update LayoutEngine constructor to accept layoutMode option in `src/layout/layout-engine.ts`
- [x] 4.2 Implement spaced mode: remove horizontal padding, use full width
- [x] 4.3 Implement compact mode: reduce spacing without overlapping

## 5. Integration

- [x] 5.1 Pass layoutMode from CLI to LayoutEngine in `src/cli/actions/render-action.ts`

## 6. Testing

- [x] 6.1 Test default layout (spaced) renders from column 0 to maxWidth
- [x] 6.2 Test --layout=spaced works same as default
- [x] 6.3 Test --layout=compact reduces spacing
- [x] 6.4 Verify --help shows new layout option values
