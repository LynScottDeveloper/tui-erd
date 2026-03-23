## Context

Currently, the CLI only accepts `on` or `off` for boolean flags like `--color`. Users expect more flexible boolean input following common CLI conventions (true/false, yes/no, 1/0).

## Goals / Non-Goals

**Goals:**
- Support multiple boolean value formats: on, off, true, false, yes, no, 1, 0
- Normalize all values to JavaScript boolean before passing to config
- Support all flag formats: `-c`, `--color`, `--color <value>`, `--color=<value>`

**Non-Goals:**
- Add new boolean flags - this is about making existing flags more flexible
- Handle non-boolean flags differently

## Decisions

1. **Create a utility function to parse boolean values**
   - Centralizes boolean parsing logic
   - Easy to extend for additional boolean flags
   - Returns `true`, `false`, or `undefined` for invalid values

2. **Supported value mappings**:
   - Truthy: 'on', 'true', 'yes', '1' → `true`
   - Falsy: 'off', 'false', 'no', '0' → `false`
   - Case-insensitive matching

3. **Keep existing behavior as default**
   - If no value provided (`-c` or `--color`), default to true
   - This maintains backward compatibility

## Risks / Trade-offs

- **[Risk]** Ambiguous values like 'maybe' → **Mitigation**: Return undefined, which falls back to default
- **[Risk]** String 'true' vs boolean `true` in commander → **Mitigation**: Handle both types in parsing

## Migration Plan

1. Update CLI option definition to use `[value]` syntax (already done for --color)
2. Add utility function to parse boolean values
3. Update main() to use the utility function
4. No migration needed - this is a non-breaking enhancement

## Open Questions

None - the approach is straightforward and low-risk.