## Context

Need to visualize checkpoint positions during development to debug routing issues.

## Goals / Non-Goals

**Goals:**
- Add `-d, --debug` CLI flag
- Draw green '@' at each checkpoint location when debug mode enabled
- Only work in development (check NODE_ENV or similar)

**Non-Goals:**
- Production debug features
- Other debug visualizations beyond checkpoints

## Decisions

1. Add debug flag to CLI parser
2. Pass debug flag through config to renderer
3. In ERD renderer, iterate through grid checkpoints and draw '@' at each position

## Risks / Trade-offs

- None - simple debug feature
