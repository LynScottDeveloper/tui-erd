import { LayoutEngine } from '../src/layout/layout-engine';
import { Table, Column, ForeignKey } from '../src/types';

describe('Layout Engine', () => {
  let engine: LayoutEngine;

  beforeEach(() => {
    engine = new LayoutEngine({ maxWidth: 80 });
  });

  test('returns empty positions for empty tables', () => {
    const result = engine.layout([]);
    
    expect(result.positions.size).toBe(0);
    expect(result.gridMeta).toBeNull();
  });

  test('returns empty positions for null tables', () => {
    const result = engine.layout(null);
    
    expect(result.positions.size).toBe(0);
    expect(result.gridMeta).toBeNull();
  });

  test('positions single table', () => {
    const tables: Table[] = [{
      name: 'users',
      columns: [{ name: 'id', type: 'INTEGER' }],
      primaryKey: 'id',
      foreignKeys: [],
      getColumn: () => undefined,
      getForeignKeyForColumn: () => undefined,
      getReferencedTable: () => [],
      getReferencedBy: () => []
    }];
    
    const result = engine.layout(tables);
    
    expect(result.positions.has('users')).toBe(true);
    expect(result.positions.get('users')!.x).toBeGreaterThanOrEqual(0);
    expect(result.positions.get('users')!.y).toBeGreaterThanOrEqual(0);
  });

  test('positions multiple tables in a row within width', () => {
    const tables: Table[] = [
      { name: 'users', columns: [{ name: 'id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
      { name: 'posts', columns: [{ name: 'id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] }
    ];
    
    const result = engine.layout(tables);
    
    expect(result.positions.has('users')).toBe(true);
    expect(result.positions.has('posts')).toBe(true);
    expect(result.positions.get('posts')!.x).toBeGreaterThan(result.positions.get('users')!.x);
  });

  test('calculates correct table width', () => {
    const table: Table = {
      name: 'users',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'very_long_column_name', type: 'VARCHAR(255)' }
      ],
      primaryKey: 'id',
      foreignKeys: [],
      getColumn: () => undefined,
      getForeignKeyForColumn: () => undefined,
      getReferencedTable: () => [],
      getReferencedBy: () => []
    };
    
    const width = engine.calculateTableWidth(table);
    
    expect(width).toBeGreaterThanOrEqual('very_long_column_name'.length);
  });

  test('respects maxWidth constraint', () => {
    const narrowEngine = new LayoutEngine({ maxWidth: 100 });
    const tables: Table[] = [
      { name: 'users', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'name', type: 'TEXT' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
      { name: 'posts', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'title', type: 'TEXT' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] }
    ];
    
    const result = narrowEngine.layout(tables);
    
    let maxX = 0;
    for (const [name, pos] of result.positions) {
      const table = tables.find(t => t.name === name);
      if (!table) continue;
      const tableWidth = narrowEngine.calculateTableWidth(table);
      const rightEdge = pos.x + tableWidth;
      if (rightEdge > maxX) maxX = rightEdge;
    }
    
    expect(maxX).toBeLessThanOrEqual(100);
  });

  test('handles tables with foreign keys', () => {
    const tables: Table[] = [
      { name: 'users', columns: [{ name: 'id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
      { name: 'posts', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'user_id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [{ column: 'user_id', references: { table: 'users', column: 'id' } }], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] }
    ];
    
    const result = engine.layout(tables);
    
    expect(result.positions.has('users')).toBe(true);
    expect(result.positions.has('posts')).toBe(true);
  });

  test('calculates table height correctly', () => {
    const table: Table = {
      name: 'users',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'name', type: 'TEXT' },
        { name: 'email', type: 'TEXT' }
      ],
      primaryKey: 'id',
      foreignKeys: [],
      getColumn: () => undefined,
      getForeignKeyForColumn: () => undefined,
      getReferencedTable: () => [],
      getReferencedBy: () => []
    };
    
    const height = engine.getTableHeight(table);
    
    expect(height).toBe(7);
  });

  test('no table overlaps', () => {
    const tables: Table[] = [
      { name: 'users', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'name', type: 'TEXT' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
      { name: 'posts', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'title', type: 'TEXT' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
      { name: 'comments', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'body', type: 'TEXT' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] }
    ];
    
    const result = engine.layout(tables);
    
    const boxes: Array<{ x: number; y: number; width: number; height: number; name: string }> = [];
    for (const table of tables) {
      const pos = result.positions.get(table.name);
      if (!pos) continue;
      const width = engine.calculateTableWidth(table);
      const height = engine.getTableHeight(table);
      boxes.push({ ...pos, width, height, name: table.name });
    }
    
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        
        const overlapX = Math.abs(a.x - b.x) < Math.max(a.width, b.width);
        const overlapY = Math.abs(a.y - b.y) < Math.max(a.height, b.height);
        
        expect(overlapX && overlapY).toBe(false);
      }
    }
  });

  test('returns grid metadata', () => {
    const tables: Table[] = [
      { name: 'users', columns: [{ name: 'id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
      { name: 'posts', columns: [{ name: 'id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] }
    ];
    
    const result = engine.layout(tables);
    
    expect(result.gridMeta).not.toBeNull();
    expect(result.gridMeta!.numTables).toBeDefined();
    expect(result.gridMeta!.tableCell).toBeDefined();
    expect(result.gridMeta!.spacing).toBeDefined();
  });
});