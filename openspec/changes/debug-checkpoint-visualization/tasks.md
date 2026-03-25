## 1. CLI Option Implementation

- [x] 1.1 Add `debug` property to CLIOptions interface in `src/cli/parser.ts`
- [x] 1.2 Add `-d, --debug` option to Commander parser in `src/cli/parser.ts`
- [x] 1.3 Update `src/utils/help.ts` to document the new option

## 2. Config Updates

- [x] 2.1 Add debug to Config interface in `src/types/index.ts`
- [x] 2.2 Add debug to config in `src/config/index.ts`

## 3. Integration

- [x] 3.1 Pass debug option from CLI to renderer in `src/cli/actions/render-action.ts`

## 4. Visualization

- [x] 4.1 Add debug checkpoint visualization in ERD renderer `src/renderer/erd-renderer.ts`
- [x] 4.2 Draw green '@' at each checkpoint position when debug enabled

## 5. Testing

- [x] 5.1 Test --debug flag shows checkpoint markers
- [x] 5.2 Verify -d shorthand works
- [x] 5.3 Verify --help shows the option
