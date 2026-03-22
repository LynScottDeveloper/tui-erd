## Why

The ERD rendering has visual issues that make the output hard to read: tables render too close together without proper spacing, relationship lines between foreign keys are missing, and table boxes are not perfectly rectangular due to content padding issues.

## What Changes

- Fix table box rendering to be perfectly rectangular with consistent width
- Add proper spacing between tables in the grid layout
- Implement visible relationship lines connecting foreign key references
- Ensure box characters align correctly regardless of content length

## Capabilities

### Modified Capabilities
- `erd-rendering`: Fix table box dimensions, add relationship lines between tables
- `layout-engine`: Ensure adequate spacing between table boxes

## Impact

- Fixes: `src/renderer/erd-renderer.js`
- Fixes: `src/layout/layout-engine.js`
