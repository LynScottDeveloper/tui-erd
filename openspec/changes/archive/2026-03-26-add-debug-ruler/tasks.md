## 1. Implement Ruler Generation

- [x] 1.1 Add `generateDebugRuler(maxWidth: number): string` method to erd-renderer.ts
- [x] 1.2 Ruler uses pattern: 9 dashes + position number, repeating (e.g., `---------1---------2...`)
- [x] 1.3 Final ruler segment fills to exactly maxWidth characters

## 2. Integrate Ruler into Debug Output

- [x] 2.1 Add ruler rendering in `formatOutput()` before drawing tables
- [x] 2.2 Only render ruler when `this.debugEnabled` is true
- [x] 2.3 Place ruler at y=0 in charGrid
- [x] 2.4 Ensure ruler does not exceed grid boundaries

## 3. Verify and Test

- [x] 3.1 Build the project and verify no TypeScript errors
- [x] 3.2 Test with `NODE_ENV=development npm run start:store -d true` and verify ruler appears
- [x] 3.3 Test with `-d false` or without development mode and verify ruler does NOT appear
