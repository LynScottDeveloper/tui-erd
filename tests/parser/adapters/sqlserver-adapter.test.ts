import { SqlserverAdapter } from '../../../src/parser/adapters/sqlserver-adapter';

describe('SqlserverAdapter', () => {
  let adapter: SqlserverAdapter;

  beforeEach(() => {
    adapter = new SqlserverAdapter();
  });

  it('should parse sqlserver-specific create table', () => {
    const sql = `
      CREATE TABLE [users] (
        [id] INT IDENTITY(1,1) PRIMARY KEY,
        [name] NVARCHAR(100) NOT NULL,
        [is_active] BIT DEFAULT 1
      );
    `;
    const ir = adapter.parse(sql);
    expect(ir.tables).toHaveLength(1);
    expect(ir.tables[0].name).toBe('users'); // brackets removed
    expect(ir.tables[0].columns[0].name).toBe('id');
    expect(ir.tables[0].columns[2].type).toBe('BIT');
  });
});
