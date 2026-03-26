import { MysqlAdapter } from '../../../src/parser/adapters/mysql-adapter';

describe('MysqlAdapter', () => {
  let adapter: MysqlAdapter;

  beforeEach(() => {
    adapter = new MysqlAdapter();
  });

  it('should parse mysql-specific create table with AUTO_INCREMENT', () => {
    const sql = `
      CREATE TABLE users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL
      ) ENGINE=InnoDB;
    `;
    const ir = adapter.parse(sql);
    expect(ir.tables).toHaveLength(1);
    expect(ir.tables[0].name).toBe('users');
    expect(ir.tables[0].columns[0].name).toBe('id');
    expect(ir.tables[0].primaryKey).toBe('id');
  });

  it('should handle backticks in names', () => {
    const sql = 'CREATE TABLE `users` (`id` INT);';
    const ir = adapter.parse(sql);
    expect(ir.tables[0].name).toBe('users');
    expect(ir.tables[0].columns[0].name).toBe('id');
  });
});
