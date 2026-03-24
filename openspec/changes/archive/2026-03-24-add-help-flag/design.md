## Context

The tui-erd CLI currently uses Commander.js for CLI parsing but lacks a customized help output. Commander provides default help but users need a more detailed help display showing all options with their short and long forms.

## Goals / Non-Goals

**Goals:**
- Add `-h, --help` and `/?` flags that display comprehensive help information
- Show app description, version, and author
- Display all CLI options in a formatted table with short (`-f`) and long (`--file`) versions
- Include usage examples
- Help display is exclusive - when help is triggered, ignore all other parameters

**Non-Goals:**
- No changes to existing functionality
- No new features beyond help display
- No changes to config file format

## Decisions

1. **Use Commander.js built-in help mechanism**: Leverage Commander's existing `--help` flag rather than implementing custom argument parsing.
   - Alternative: Custom help output using own argument parsing - rejected because it adds complexity and duplicates Commander functionality.

2. **Help output format**: Use formatted text output with clear table-like structure.
   - Alternative: JSON output - rejected, not user-friendly for CLI help.

3. **Options to document**: All existing options plus the help flag itself.

4. **Exclusive help behavior**: When `-h`, `--help`, or `/?` is provided, ignore all other parameters and only display help.
   - Alternative: Allow help with other options - rejected, confusing UX and unnecessary complexity.

5. **/? flag support**: Add `/?` as a Windows-style help trigger.
   - Alternative: Only use POSIX-style flags - rejected, `/?` is common on Windows and users expect it.

## Risks / Trade-offs

- **Risk**: Commander's default help format may not exactly match requirements → **Mitigation**: Override help function to customize output format.
- **Risk**: Help text may become outdated as options change → **Mitigation**: Keep help text in sync with Commander configuration in index.ts.
