## Why

The `--color` flag currently only accepts 'on' or 'off' as values. Users expect more flexible boolean input (true/false, yes/no, 1/0) following common CLI conventions. Making boolean flags accept multiple value formats improves usability and follows established patterns in tools like git, docker, and kubectl.

## What Changes

- Update `--color` flag to accept both on/off and true/false values
- Support: `on`, `off`, `true`, `false`, `yes`, `no`, `1`, `0`
- Normalize all values to boolean before passing to config
- Support both flag formats: `-c`, `--color`, `--color <value>`, `--color=<value>`

## Capabilities

### New Capabilities

- `boolean-flag-flexibility`: Allow boolean CLI flags to accept multiple value formats (on/off, true/false, yes/no, 1/0)

### Modified Capabilities

- None

## Impact

- `src/index.js` - Update CLI option parsing to handle multiple boolean value formats
- No breaking changes to existing usage