import { MariadbAdapter } from '../../../src/parser/adapters/mariadb-adapter';

describe('MariadbAdapter', () => {
  let adapter: MariadbAdapter;

  beforeEach(() => {
    adapter = new MariadbAdapter();
  });

  it('should parse mariadb-specific create table', () => {
    const sql = `
      CREATE TABLE users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL
      ) ENGINE=MariaDB;
    `;
    const ir = adapter.parse(sql);
    expect(ir.tables).toHaveLength(1);
    expect(ir.tables[0].name).toBe('users');
  });
});
