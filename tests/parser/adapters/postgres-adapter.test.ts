import { PostgresAdapter } from '../../../src/parser/adapters/postgres-adapter';

describe('PostgresAdapter', () => {
  let adapter: PostgresAdapter;

  beforeEach(() => {
    adapter = new PostgresAdapter();
  });

  it('should parse postgres-specific create table with SERIAL and UUID', () => {
    const sql = `
      CREATE TABLE public.users (
        id SERIAL PRIMARY KEY,
        user_uuid UUID DEFAULT gen_random_uuid(),
        name TEXT NOT NULL
      );
    `;
    const ir = adapter.parse(sql);
    expect(ir.tables).toHaveLength(1);
    expect(ir.tables[0].name).toBe('users'); // schema prefix removed
    expect(ir.tables[0].columns[0].name).toBe('id');
    expect(ir.tables[0].columns[0].type).toBe('INTEGER'); // normalized SERIAL
    expect(ir.tables[0].columns[1].name).toBe('user_uuid');
    expect(ir.tables[0].columns[1].type).toBe('UUID');
    expect(ir.tables[0].columns[1].defaultValue).toBe('gen_random_uuid()');
  });

  it('should handle schema prefixes in foreign keys', () => {
    const sql = `
      CREATE TABLE public.posts (
        id SERIAL PRIMARY KEY,
        author_id INTEGER REFERENCES public.users(id)
      );
    `;
    const ir = adapter.parse(sql);
    expect(ir.tables[0].foreignKeys).toHaveLength(1);
    expect(ir.tables[0].foreignKeys[0].references.table).toBe('users');
  });
});
