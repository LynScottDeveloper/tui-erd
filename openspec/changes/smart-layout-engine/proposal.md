## Why

Current layout places tables in a simple row-by-row grid without considering relationships. This causes overlapping connector lines and suboptimal visual organization.

## What Changes

- Smart layout algorithm that considers FK relationships during table placement
- Group related tables together to minimize connector line crossings
- Allow both horizontal and vertical expansion
- Place child tables below/right of parent tables

## Capabilities

### Modified Capabilities
- `layout-engine`: Smart table arrangement based on relationships

## Impact
- Fixes: `src/layout/layout-engine.js`
