## 1. Analysis and Diagnosis

- [x] 1.1 Analyze current checkpoint creation in layout-engine.ts
- [x] 1.2 Identify why checkpoints don't align with table positions in spaced mode
- [x] 1.3 Verify checkpoint neighbor connections in both modes

## 2. Checkpoint Grid Fix

- [x] 2.1 Fix checkpoint grid creation to align with table positions in spaced mode
- [x] 2.2 Ensure checkpoint grid works correctly with horizontal padding in compact mode
- [x] 2.3 Rebuild checkpoint neighbors after table placement

## 3. Pathfinding Improvements

- [x] 3.1 Optimize BFS to prefer fewer turns
- [x] 3.2 Add path length priority for direct routes
- [x] 3.3 Test pathfinding in both layout modes

## 4. Verification

- [x] 4.1 Test spaced mode with sample SQL - verify L-shaped routes
- [x] 4.2 Test compact mode with sample SQL - verify routes
- [x] 4.3 Verify relationship lines don't take random/circuitous paths
