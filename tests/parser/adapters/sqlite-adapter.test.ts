import { SqliteAdapter } from '../../../src/parser/adapters/sqlite-adapter';

describe('SqliteAdapter', () => {
  let adapter: SqliteAdapter;

  beforeEach(() => {
    adapter = new SqliteAdapter();
  });

  it('should parse sqlite-specific create table', () => {
    const sql = `
      CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL
      );
    `;
    const ir = adapter.parse(sql);
    expect(ir.tables).toHaveLength(1);
    expect(ir.tables[0].name).toBe('users');
    expect(ir.tables[0].columns[0].name).toBe('id');
    expect(ir.tables[0].columns[0].type).toBe('INTEGER');
    expect(ir.tables[0].primaryKey).toBe('id');
  });

  it('should handle inline column references', () => {
    const sql = `
      CREATE TABLE posts (
        id INTEGER PRIMARY KEY,
        user_id INTEGER REFERENCES users(id)
      );
    `;
    const ir = adapter.parse(sql);
    expect(ir.tables[0].foreignKeys).toHaveLength(1);
    expect(ir.tables[0].foreignKeys[0].references.table).toBe('users');
  });
});
