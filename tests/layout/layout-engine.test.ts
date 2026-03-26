import { LayoutEngine } from '../../src/layout/layout-engine';
import { Table } from '../../src/types';

describe('Layout Engine Unit Tests', () => {
  let engine: LayoutEngine;

  beforeEach(() => {
    engine = new LayoutEngine({ maxWidth: 100, layout: 'spaced' });
  });

  describe('layout', () => {
    test('returns empty positions for empty tables', () => {
      const result = engine.layout([]);
      expect(result.positions.size).toBe(0);
      expect(result.grid.cells.length).toBe(0);
    });

    test('positions single table', () => {
      const tables: Table[] = [new Table('users', [{ name: 'id', type: 'INTEGER' }], 'id')];
      const result = engine.layout(tables);
      expect(result.positions.has('users')).toBe(true);
      const pos = result.positions.get('users')!;
      expect(pos.width).toBe(12); // min width
      expect(pos.height).toBe(5); // 3 (header) + 1 (col) + 1 (footer)
    });

    test('positions multiple tables in grid', () => {
      const tables: Table[] = [
        new Table('users', [{ name: 'id', type: 'INTEGER' }], 'id'),
        new Table('posts', [{ name: 'id', type: 'INTEGER' }], 'id')
      ];
      const result = engine.layout(tables);
      expect(result.positions.has('users')).toBe(true);
      expect(result.positions.has('posts')).toBe(true);
      expect(result.positions.get('posts')!.x).not.toBe(result.positions.get('users')!.x);
    });
  });

  describe('layoutDetail', () => {
    test('renders tables in a vertical list', () => {
      engine = new LayoutEngine({ layout: 'detail', maxWidth: 100 });
      const tables: Table[] = [
        new Table('users', [{ name: 'id', type: 'INTEGER' }], 'id'),
        new Table('posts', [{ name: 'id', type: 'INTEGER' }], 'id')
      ];
      const result = engine.layout(tables);
      
      const userPos = result.positions.get('users')!;
      const postPos = result.positions.get('posts')!;
      
      expect(userPos.x).toBe(postPos.x); // Centered in the same column
      expect(postPos.y).toBeGreaterThan(userPos.y);
      expect(result.grid.cells[0].length).toBe(3); // [spacing][table][spacing]
    });
  });

  describe('calculateTableWidth', () => {
    test('calculates correct table width with PK', () => {
      const table = new Table('users', [
        { name: 'id', type: 'INTEGER' },
        { name: 'name', type: 'VARCHAR(255)' }
      ], 'id');
      const width = engine.calculateTableWidth(table);
      expect(width).toBeGreaterThanOrEqual('name'.length);
      expect(width).toBeGreaterThanOrEqual(12); // minimum width
    });

    test('calculates correct table width with FK', () => {
      const table = new Table('posts', [
        { name: 'user_id', type: 'INTEGER' }
      ], undefined, [{ column: 'user_id', references: { table: 'users', column: 'id' } }]);
      const width = engine.calculateTableWidth(table);
      expect(width).toBeGreaterThanOrEqual('user_id (FK)'.length);
    });
  });

  describe('getTableHeight', () => {
    test('calculates table height correctly', () => {
      const table = new Table('users', [
        { name: 'id', type: 'INTEGER' },
        { name: 'name', type: 'TEXT' }
      ], 'id');
      const height = engine.getTableHeight(table);
      expect(height).toBe(6); // 3 + 2 + 1
    });
  });

  describe('getBestLayout', () => {
    test('returns a valid layout', () => {
      const tables: Table[] = [
        new Table('users', [{ name: 'id', type: 'INTEGER' }], 'id'),
        new Table('posts', [{ name: 'id', type: 'INTEGER' }], 'id')
      ];
      const result = engine.getBestLayout(tables);
      expect(result.positions.size).toBe(2);
    });

    test('handles single table case in getBestLayout', () => {
      const tables: Table[] = [new Table('users', [{ name: 'id', type: 'INTEGER' }], 'id')];
      const result = engine.getBestLayout(tables);
      expect(result.positions.size).toBe(1);
    });
  });
});
