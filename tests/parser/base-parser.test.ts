import { SqlParser, DatabaseType } from '../../src/parser/base-parser';
import { IR, Table } from '../../src/types';

// Concrete implementation for testing base methods
class TestParser extends SqlParser {
  constructor(dbType: DatabaseType = 'sqlite') {
    super(dbType);
  }
  parse(sqlContent: string): IR {
    return { tables: [] };
  }
  
  // Expose protected methods for testing
  public testExtractStatements(sql: string) { return this.extractStatements(sql); }
  public testSplitIntoParts(body: string) { return this.splitIntoParts(body); }
  public testResolveForeignKeys(tables: Table[]) { return this.resolveForeignKeys(tables); }
  public testParseTableName(statement: string) { return this.parseTableName(statement); }
}

describe('Base Parser', () => {
  let parser: TestParser;

  beforeEach(() => {
    parser = new TestParser();
  });

  describe('extractStatements', () => {
    test('splits multiple statements by semicolon', () => {
      const sql = 'CREATE TABLE a (id INT); CREATE TABLE b (id INT);';
      const statements = parser.testExtractStatements(sql);
      expect(statements).toHaveLength(2);
      expect(statements[0]).toContain('CREATE TABLE a');
      expect(statements[1]).toContain('CREATE TABLE b');
    });

    test('ignores semicolons inside parentheses', () => {
      const sql = 'CREATE TABLE a (id INT; name TEXT);';
      const statements = parser.testExtractStatements(sql);
      expect(statements).toHaveLength(1);
    });
  });

  describe('splitIntoParts', () => {
    test('splits column definitions by comma', () => {
      const body = 'id INT, name TEXT, PRIMARY KEY (id)';
      const parts = parser.testSplitIntoParts(body);
      expect(parts).toHaveLength(3);
      expect(parts[0]).toBe('id INT');
      expect(parts[1]).toBe('name TEXT');
    });

    test('ignores commas inside parentheses', () => {
      const body = 'id INT, price DECIMAL(10, 2)';
      const parts = parser.testSplitIntoParts(body);
      expect(parts).toHaveLength(2);
      expect(parts[1]).toBe('price DECIMAL(10, 2)');
    });
  });

  describe('parseTableName', () => {
    test('extracts table name', () => {
      const sql = 'CREATE TABLE users (id INT)';
      expect(parser.testParseTableName(sql)).toBe('users');
    });

    test('extracts table name with IF NOT EXISTS', () => {
      const sql = 'CREATE TABLE IF NOT EXISTS products (id INT)';
      expect(parser.testParseTableName(sql)).toBe('products');
    });
  });

  describe('resolveForeignKeys', () => {
    test('adds missing columns for foreign keys', () => {
      const usersTable = new Table('users', [{ name: 'id', type: 'INT' }], 'id');
      const postsTable = new Table('posts', [
        { name: 'id', type: 'INT' },
        { name: 'author_id', type: 'INT' }
      ], 'id', [{ column: 'author_id', references: { table: 'users', column: 'id' } }]);
      
      const tables = [usersTable, postsTable];
      parser.testResolveForeignKeys(tables);
      
      expect(usersTable.columns.some(c => c.name === 'id')).toBe(true);
    });
  });
});
