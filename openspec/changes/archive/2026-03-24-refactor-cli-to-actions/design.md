## Context

The current src/index.ts has a monolithic main() function that handles CLI parsing, config loading, file I/O, SQL parsing, layout, and rendering. This violates separation of concerns and makes testing difficult.

## Goals / Non-Goals

**Goals:**
- Create clean action-based architecture in src/cli/
- Main function only dispatches to actions based on parsed input
- Each action follows a common interface: (options) => Result
- Easy to add new actions without modifying core logic

**Non-Goals:**
- No changes to core modules (parser, layout, renderer)
- No new features beyond refactoring
- Keep same CLI interface for users

## Decisions

1. **Action Interface**: Each action exports `execute(options: ActionOptions): Promise<void>` or sync version
   - Alternative: Callback-based - rejected, less common in TypeScript
   - Alternative: Return Result type - adopted for consistency

2. **Directory Structure**:
   ```
   src/cli/
   ├── index.ts          # Exports CLI runner
   ├── parser.ts         # CLI argument parsing (handles ALL options)
   ├── actions/
   │   ├── index.ts      # Action dispatcher
   │   ├── help-action.ts    # -h, --help, /?
   │   ├── render-action.ts  # -f, --file (main action)
   │   ├── type-action.ts    # -t, --type
   │   ├── color-action.ts   # -c, --color
   │   ├── stats-action.ts   # -s, --stats
   │   ├── theme-action.ts   # --theme
   │   ├── max-width-action.ts # --max-width
   │   └── layout-action.ts  # --layout
   ```

3. **Action Pattern**: Each CLI option has its own action following a common interface:
   ```typescript
   interface CliAction {
     name: string;
     execute(opts: ActionOptions): void;
   }
   ```
   - The render-action is the main action that triggers ERD rendering
   - Other actions (help, color, stats, etc.) configure the render context before rendering
   - Actions can be chained or composed

4. **Error Handling**: Actions handle their own errors, CLI runner catches and displays

## Risks / Trade-offs

- **Risk**: Breaking existing CLI interface → **Mitigation**: Keep same Commander options
- **Risk**: Import cycles → **Mitigation**: Actions import from core modules, not from cli/
