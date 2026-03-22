## Why

Relationship lines should visually connect PK fields to FK fields directly, not from table headers.

## What Changes

- Draw relationship lines from PK column row to FK column row
- Label the relationship with the FK column name
- Maintain clean orthogonal routing

## Capabilities

### Modified Capabilities
- `erd-rendering`: PK-to-FK relationship line routing
