import { LayoutEngine } from '../src/layout/layout-engine';
import { Table } from '../src/types';

describe('Layout Engine', () => {
  let engine: LayoutEngine;

  beforeEach(() => {
    engine = new LayoutEngine({ maxWidth: 80 });
  });

  test('returns empty positions for empty tables', () => {
    const result = engine.layout([]);
    
    expect(result.positions.size).toBe(0);
    expect(result.grid.cells.length).toBe(0);
  });

  test('positions single table', () => {
    const tables: Table[] = [new Table('users', [{ name: 'id', type: 'INTEGER' }], 'id')];
    
    const result = engine.layout(tables);
    
    expect(result.positions.has('users')).toBe(true);
    expect(result.positions.get('users')!.x).toBeGreaterThanOrEqual(0);
    expect(result.positions.get('users')!.y).toBeGreaterThanOrEqual(0);
  });

  test('positions multiple tables in grid', () => {
    const tables: Table[] = [
      new Table('users', [{ name: 'id', type: 'INTEGER' }], 'id'),
      new Table('posts', [{ name: 'id', type: 'INTEGER' }], 'id')
    ];
    
    const result = engine.layout(tables);
    
    expect(result.positions.has('users')).toBe(true);
    expect(result.positions.has('posts')).toBe(true);
    // In our new grid, tables are at (1,1), (1,3) or (3,1) etc.
    expect(result.positions.get('posts')!.x).not.toBe(result.positions.get('users')!.x);
  });

  test('calculates correct table width', () => {
    const table = new Table('users', [
      { name: 'id', type: 'INTEGER' },
      { name: 'very_long_column_name', type: 'VARCHAR(255)' }
    ], 'id');
    
    const width = engine.calculateTableWidth(table);
    
    expect(width).toBeGreaterThanOrEqual('very_long_column_name'.length);
  });

  test('handles tables with foreign keys', () => {
    const tables: Table[] = [
      new Table('users', [{ name: 'id', type: 'INTEGER' }], 'id'),
      new Table('posts', [
        { name: 'id', type: 'INTEGER' },
        { name: 'user_id', type: 'INTEGER' }
      ], 'id', [{ column: 'user_id', references: { table: 'users', column: 'id' } }])
    ];
    
    const result = engine.layout(tables);
    
    expect(result.positions.has('users')).toBe(true);
    expect(result.positions.has('posts')).toBe(true);
  });

  test('calculates table height correctly', () => {
    const table = new Table('users', [
      { name: 'id', type: 'INTEGER' },
      { name: 'name', type: 'TEXT' },
      { name: 'email', type: 'TEXT' }
    ], 'id');
    
    const height = engine.getTableHeight(table);
    
    expect(height).toBe(7);
  });

  test('no table overlaps', () => {
    const tables: Table[] = [
      new Table('users', [{ name: 'id', type: 'INTEGER' }], 'id'),
      new Table('posts', [{ name: 'id', type: 'INTEGER' }], 'id'),
      new Table('comments', [{ name: 'id', type: 'INTEGER' }], 'id')
    ];
    
    const result = engine.layout(tables);
    
    const boxes = Array.from(result.positions.entries()).map(([name, pos]) => {
      return { ...pos, name };
    });
    
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        
        const noOverlapX = a.x + a.width <= b.x || b.x + b.width <= a.x;
        const noOverlapY = a.y + a.height <= b.y || b.y + b.height <= a.y;
        
        expect(noOverlapX || noOverlapY).toBe(true);
      }
    }
  });

  test('returns grid object', () => {
    const tables: Table[] = [
      new Table('users', [{ name: 'id', type: 'INTEGER' }], 'id'),
      new Table('posts', [{ name: 'id', type: 'INTEGER' }], 'id')
    ];
    
    const result = engine.layout(tables);
    
    expect(result.grid).toBeDefined();
    expect(result.grid.cells.length).toBeGreaterThan(0);
    expect(result.grid.checkpoints.length).toBeGreaterThan(0);
  });
});
