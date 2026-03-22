const { LayoutEngine } = require('../src/layout/layout-engine');

describe('Layout Engine', () => {
  let engine;

  beforeEach(() => {
    engine = new LayoutEngine({ maxWidth: 80 });
  });

  test('returns empty array for empty tables', () => {
    const result = engine.layout([]);
    
    expect(result).toEqual([]);
  });

  test('returns empty array for null tables', () => {
    const result = engine.layout(null);
    
    expect(result).toEqual([]);
  });

  test('positions single table', () => {
    const tables = [{
      name: 'users',
      columns: [{ name: 'id', type: 'INTEGER' }],
      primaryKey: 'id',
      foreignKeys: []
    }];
    
    const result = engine.layout(tables);
    
    expect(result.has('users')).toBe(true);
    expect(result.get('users').x).toBe(0);
    expect(result.get('users').y).toBe(0);
  });

  test('positions multiple tables in a row within width', () => {
    const tables = [
      { name: 'users', columns: [{ name: 'id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [] },
      { name: 'posts', columns: [{ name: 'id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [] }
    ];
    
    const result = engine.layout(tables);
    
    expect(result.get('users').x).toBe(0);
    expect(result.get('posts').x).toBeGreaterThan(0);
  });

  test('calculates correct table width', () => {
    const table = {
      name: 'users',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'very_long_column_name', type: 'VARCHAR(255)' }
      ],
      primaryKey: 'id',
      foreignKeys: []
    };
    
    const width = engine.calculateTableWidth(table);
    
    expect(width).toBeGreaterThanOrEqual('very_long_column_name'.length);
  });

  test('respects maxWidth constraint', () => {
    const narrowEngine = new LayoutEngine({ maxWidth: 100 });
    const tables = [
      { name: 'users', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'name', type: 'TEXT' }], primaryKey: 'id', foreignKeys: [] },
      { name: 'posts', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'title', type: 'TEXT' }], primaryKey: 'id', foreignKeys: [] }
    ];
    
    const result = narrowEngine.layout(tables);
    
    let maxX = 0;
    for (const [name, pos] of result) {
      const table = tables.find(t => t.name === name);
      const tableWidth = narrowEngine.calculateTableWidth(table);
      const rightEdge = pos.x + tableWidth;
      if (rightEdge > maxX) maxX = rightEdge;
    }
    
    expect(maxX).toBeLessThanOrEqual(100);
  });

  test('handles tables with foreign keys', () => {
    const tables = [
      { name: 'users', columns: [{ name: 'id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [] },
      { name: 'posts', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'user_id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [{ column: 'user_id', references: { table: 'users', column: 'id' } }] }
    ];
    
    const result = engine.layout(tables);
    
    expect(result.has('users')).toBe(true);
    expect(result.has('posts')).toBe(true);
  });

  test('calculates table height correctly', () => {
    const table = {
      name: 'users',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'name', type: 'TEXT' },
        { name: 'email', type: 'TEXT' }
      ],
      primaryKey: 'id',
      foreignKeys: []
    };
    
    const height = engine.getTableHeight(table);
    
    expect(height).toBe(7);
  });

  test('no table overlaps', () => {
    const tables = [
      { name: 'users', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'name', type: 'TEXT' }], primaryKey: 'id', foreignKeys: [] },
      { name: 'posts', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'title', type: 'TEXT' }], primaryKey: 'id', foreignKeys: [] },
      { name: 'comments', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'body', type: 'TEXT' }], primaryKey: 'id', foreignKeys: [] }
    ];
    
    const result = engine.layout(tables);
    
    const boxes = [];
    for (const table of tables) {
      const pos = result.get(table.name);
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
});
