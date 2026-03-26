import { OracleAdapter } from '../../../src/parser/adapters/oracle-adapter';

describe('OracleAdapter', () => {
  let adapter: OracleAdapter;

  beforeEach(() => {
    adapter = new OracleAdapter();
  });

  it('should parse oracle-specific create table', () => {
    const sql = `
      CREATE TABLE users (
        id NUMBER PRIMARY KEY,
        username VARCHAR2(50) NOT NULL
      );
    `;
    const ir = adapter.parse(sql);
    expect(ir.tables).toHaveLength(1);
    expect(ir.tables[0].name).toBe('users');
    expect(ir.tables[0].columns[1].type).toBe('VARCHAR2(50)');
  });
});
