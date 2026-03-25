## 1. CLI Option Implementation

- [x] 1.1 Add `random` property to CLIOptions interface in `src/cli/parser.ts`
- [x] 1.2 Add `--random` / `-r` option to Commander parser in `src/cli/parser.ts`
- [x] 1.3 Update `src/utils/help.ts` to document the new option in help output

## 2. Layout Engine Updates

- [x] 2.1 Add `random` property to LayoutOptions interface in `src/types/index.ts`
- [x] 2.2 Update LayoutEngine constructor to accept `random` option in `src/layout/layout-engine.ts`
- [x] 2.3 Modify `getBestLayout()` to conditionally skip random trials when `random=false`

## 3. Integration

- [x] 3.1 Pass `random` option from CLI to LayoutEngine in `src/cli/actions/render-action.ts`

## 4. Testing

- [x] 4.1 Test default behavior (random=true) works as before
- [x] 4.2 Test --random=false renders tables in original order
- [x] 4.3 Test -r false shorthand works
- [x] 4.4 Verify --help shows the new option
