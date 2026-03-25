## Context

Currently, the ERD renderer uses `LayoutEngine.getBestLayout()` which tests multiple random permutations of table layouts to find the one with minimal line overlapping. This happens in `src/layout/layout-engine.ts` lines 293-314. The function runs `numTrials = Math.max(10, tables.length * 2)` iterations, shuffling tables randomly each time.

## Goals / Non-Goals

**Goals:**
- Add CLI flag `--random` / `-r` to control layout randomization
- When `--random=true` (default): current behavior with random trials
- When `--random=false`: use original table order from SQL file
- Update help text to document the new flag

**Non-Goals:**
- Changing layout algorithm itself (still uses same grid-based algorithm)
- Adding new layout types beyond auto
- Persisting user preferences

## Decisions

1. **Where to add the flag:**
   - CLI parser in `src/cli/parser.ts` as a new option
   - Pass through to `LayoutEngine` constructor
   - `getBestLayout()` checks flag: if false, just call `layout()` once with original order

2. **Implementation approach:**
   - Add `random` to `CLIOptions` interface
   - Add `--random` / `-r` option to Commander.js parser
   - Add `random` to LayoutOptions interface in types
   - Pass the flag from render-action to LayoutEngine
   - Modify `getBestLayout()` to conditionally skip random trials

3. **Default behavior:**
   - Default is `true` (current behavior preserved)
   - This is a non-breaking change

## Risks / Trade-offs

- Minimal risk - simple flag addition
- Performance: when `--random=false`, layout computation is O(1) vs O(n*trials)
