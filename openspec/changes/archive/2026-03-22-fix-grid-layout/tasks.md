## 1. Layout Engine Refactor

- [x] 1.1 Calculate grid dimensions (cols x rows) based on table count
- [x] 1.2 Calculate cell dimensions (table cell width/height, spacing cell width/height)
- [x] 1.3 Implement grid matrix positioning (even rows/cols = tables, odd = spacing)
- [x] 1.4 Update position calculation to use grid coordinates
- [x] 1.5 Store grid metadata (cell sizes, spacing sizes) for renderer use

## 2. Renderer Connector Routing

- [x] 2.1 Add grid metadata to tableData in render()
- [x] 2.2 Calculate routing points based on grid structure (not ad-hoc)
- [x] 2.3 Route horizontal segments through spacing columns (centered)
- [x] 2.4 Route vertical segments through spacing rows (centered)
- [x] 2.5 Draw orthogonal lines with junctions (+)
- [x] 2.6 Draw arrow pointing toward PK field

## 3. Testing & Verification

- [x] 3.1 Run existing tests to ensure no regressions
- [x] 3.2 Test 2x2 layout renders correctly
- [x] 3.3 Test 3x3 layout renders correctly
- [x] 3.4 Verify arrows point toward PK fields
- [x] 3.5 Verify lines route through spacing cells only
