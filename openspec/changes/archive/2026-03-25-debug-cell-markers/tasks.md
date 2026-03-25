## 1. Add Cell Corner Markers to Renderer

- [x] 1.1 Read grid cells in erd-renderer.ts formatOutput method
- [x] 1.2 Add logic to place green '+' at top-right corner of table cells (gx%2===1 && gy%2===1)
- [x] 1.3 Add logic to place blue '+' at top-right corner of spacing cells
- [x] 1.4 Add bounds checking to skip occupied positions
- [x] 1.5 Add colors for the new markers (blue/cyan for spacing cells)

## 2. Keep Existing Checkpoint Markers

- [x] 2.1 Verify '@' checkpoint markers still work after changes

## 3. Testing

- [x] 3.1 Test with NODE_ENV=development --debug to verify both '+' and '@' appear
- [x] 3.2 Test that green '+' appears on table cells
- [x] 3.3 Test that blue '+' appears on spacing cells
- [x] 3.4 Verify production mode hides --debug flag