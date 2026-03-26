## Context

The tui-erd project currently has integration tests in the `tests/` folder but lacks dedicated unit tests for core classes and functions. The source code is organized into six main folders: `/cli`, `/config`, `/layout`, `/parser`, `/renderer`, and `/utils`. All source files are TypeScript. The project uses Jest as its test framework.

## Goals / Non-Goals

**Goals:**
- Create unit tests for all major classes and functions in the specified folders
- Achieve 80% code coverage across all source files
- Mirror source folder structure in test organization
- Ensure tests are maintainable and run quickly

**Non-Goals:**
- Modify existing integration tests
- Change production code to make testing easier
- Add end-to-end tests
- Create test coverage for dist/ or sample/ files

## Decisions

1. **Test file organization**: Tests will be placed in `tests/` with subfolders mirroring `src/` structure (e.g., `tests/cli/`, `tests/config/`, etc.)
2. **Test file naming**: Each test file will follow the pattern `{module-name}.test.ts`
3. **Jest configuration**: No changes to Jest configuration needed; use existing setup with ts-jest
4. **Coverage approach**: Run `npm test -- --coverage` to measure coverage; no changes to package.json scripts required
5. **Test style**: Use Arrange-Act-Assert pattern with descriptive test names following the pattern `describe("function/class", () => { it("should...", ...) })`

## Risks / Trade-offs

- [Risk] Adapters have database-specific SQL differences → Mitigation: Test each adapter with representative SQL samples for that database type
- [Risk] Layout engine has complex coordinate calculations → Mitigation: Focus on boundary conditions and well-known input/output pairs
- [Risk] Line renderer draws complex paths → Mitigation: Test by checking relationship map output rather than pixel-perfect rendering
- [Risk] Some classes have many private methods → Mitigation: Test public API thoroughly; consider testing key private methods if they contain complex logic

## Open Questions

- Should we add a coverage threshold to Jest config? (Recommended: yes, set to 80%)
- How to handle testing abstract base classes like SqlParser? (Test concrete implementations)