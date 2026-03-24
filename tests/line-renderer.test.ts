import { LineRenderer } from '../src/renderer/line-renderer';
import { LayoutEngine } from '../src/layout/layout-engine';
import { Table, TableData, Grid } from '../src/types';

describe('LineRenderer', () => {
  let lineRenderer: LineRenderer;
  let charGrid: string[][];
  let tableBounds: Set<string>;
  let tableData: TableData[];
  let grid: Grid;
  let layoutEngine: LayoutEngine;

  function createMockTables(): Table[] {
    const users = new Table('users', [
      { name: 'id', type: 'INTEGER' },
      { name: 'name', type: 'TEXT' }
    ], 'id');

    const posts = new Table('posts', [
      { name: 'id', type: 'INTEGER' },
      { name: 'user_id', type: 'INTEGER' },
      { name: 'title', type: 'TEXT' }
    ], 'id', [
      { column: 'user_id', references: { table: 'users', column: 'id' } }
    ]);

    const authors = new Table('post_authors', [
      { name: 'id', type: 'INTEGER' },
      { name: 'post_id', type: 'INTEGER' },
      { name: 'author_id', type: 'INTEGER' }
    ], 'id', [
      { column: 'post_id', references: { table: 'posts', column: 'id' } },
      { column: 'author_id', references: { table: 'users', column: 'id' } }
    ]);

    return [users, posts, authors];
  }

  beforeEach(() => {
    layoutEngine = new LayoutEngine({ maxWidth: 100 });
    const tables = createMockTables();
    const result = layoutEngine.layout(tables);
    grid = result.grid;
    
    charGrid = Array(100).fill(null).map(() => Array(200).fill(' '));
    tableBounds = new Set();
    
    tableData = tables.map(table => {
      const pos = result.positions.get(table.name)!;
      return {
        table,
        pos,
        width: pos.width,
        height: pos.height,
        lines: [],
        renderedWidth: pos.width,
        pkPositions: [],
        fkPositions: []
      };
    });

    lineRenderer = new LineRenderer(charGrid, tableBounds, tableData, grid);
  });

  describe('Relationship Notations', () => {
    test('many-to-one relationship shows * and <', () => {
      const sourceTd = tableData[1]; // posts
      const targetTd = tableData[0]; // users
      const fk = sourceTd.table.foreignKeys[0];

      const origin = { x: sourceTd.pos.x, y: sourceTd.pos.y + 2, side: 'left' };
      const target = { x: targetTd.pos.x + targetTd.width, y: targetTd.pos.y + 1, side: 'right' };

      lineRenderer.drawLine(origin, target, null, 'left', sourceTd, targetTd, fk);

      expect(charGrid[origin.y][origin.x - 1]).toBe('*');
      expect(charGrid[target.y][target.x + 1]).toBe('<');
    });

    test('many-to-many relationship shows * on both ends', () => {
      const sourceTd = tableData[2]; // post_authors
      const targetTd = tableData[0]; // users
      const fk = sourceTd.table.foreignKeys[1]; // author_id -> users.id

      // Mocking many-to-many check: source has multiple FKs, target has multiple refs
      // In our mock, users is referenced by both posts and post_authors
      const origin = { x: sourceTd.pos.x, y: sourceTd.pos.y + 3, side: 'left' };
      const target = { x: targetTd.pos.x + targetTd.width, y: targetTd.pos.y + 1, side: 'right' };

      lineRenderer.drawLine(origin, target, null, 'left', sourceTd, targetTd, fk);

      expect(charGrid[origin.y][origin.x - 1]).toBe('*');
      expect(charGrid[target.y][target.x + 1]).toBe('*');
    });
  });

  describe('Checkpoint Routing', () => {
    test('routes through checkpoints and uses + for corners', () => {
      const sourceTd = tableData[1]; // posts (middle table)
      const targetTd = tableData[0]; // users (top left)
      const fk = sourceTd.table.foreignKeys[0];

      const origin = { x: sourceTd.pos.x, y: sourceTd.pos.y + 2, side: 'left' };
      const target = { x: targetTd.pos.x + targetTd.width, y: targetTd.pos.y + 1, side: 'right' };

      lineRenderer.drawLine(origin, target, null, 'left', sourceTd, targetTd, fk);

      // Verify that some '+' exists in the path
      let plusFound = false;
      for (let y = 0; y < 100; y++) {
        for (let x = 0; x < 200; x++) {
          if (charGrid[y][x] === '+') plusFound = true;
        }
      }
      expect(plusFound).toBe(true);
    });
  });
});
