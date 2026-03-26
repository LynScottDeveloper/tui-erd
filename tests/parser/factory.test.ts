import { ParserFactory } from '../../src/parser/factory';
import { SqliteAdapter } from '../../src/parser/adapters/sqlite-adapter';
import { MysqlAdapter } from '../../src/parser/adapters/mysql-adapter';
import { PostgresAdapter } from '../../src/parser/adapters/postgres-adapter';

describe('ParserFactory', () => {
  describe('create', () => {
    test('creates sqlite adapter by default', () => {
      const parser = ParserFactory.create('sqlite');
      expect(parser).toBeInstanceOf(SqliteAdapter);
    });

    test('creates mysql adapter', () => {
      const parser = ParserFactory.create('mysql');
      expect(parser).toBeInstanceOf(MysqlAdapter);
    });

    test('creates postgres adapter', () => {
      const parser = ParserFactory.create('postgres');
      expect(parser).toBeInstanceOf(PostgresAdapter);
    });
  });

  describe('detect', () => {
    test('detects postgres from SERIAL', () => {
      const sql = 'CREATE TABLE users (id SERIAL PRIMARY KEY)';
      const parser = ParserFactory.detect(sql);
      expect(parser).toBeInstanceOf(PostgresAdapter);
    });

    test('detects mysql from AUTO_INCREMENT', () => {
      const sql = 'CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY)';
      const parser = ParserFactory.detect(sql);
      expect(parser).toBeInstanceOf(MysqlAdapter);
    });

    test('detects sqlite as fallback', () => {
      const sql = 'CREATE TABLE users (id INT PRIMARY KEY)';
      const parser = ParserFactory.detect(sql);
      expect(parser).toBeInstanceOf(SqliteAdapter);
    });
  });

  describe('parse', () => {
    test('calls parse with detected adapter', () => {
      const sql = 'CREATE TABLE users (id SERIAL PRIMARY KEY)';
      const ir = ParserFactory.parse(sql);
      expect(ir.tables).toHaveLength(1);
    });

    test('calls parse with specified adapter', () => {
      const sql = 'CREATE TABLE users (id INT)';
      const ir = ParserFactory.parse(sql, { dbType: 'mysql' });
      expect(ir.tables).toHaveLength(1);
    });
  });
});
