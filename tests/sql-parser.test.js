const { parseSql } = require('../src/parser/sql-parser');

describe('SQL Parser', () => {
  test('parses simple CREATE TABLE statement', () => {
    const sql = `
      CREATE TABLE users (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL
      );
    `;
    
    const result = parseSql(sql);
    
    expect(result.tables).toHaveLength(1);
    expect(result.tables[0].name).toBe('users');
    expect(result.tables[0].columns).toHaveLength(2);
    expect(result.tables[0].columns[0].name).toBe('id');
    expect(result.tables[0].columns[0].type).toBe('INTEGER');
    expect(result.tables[0].primaryKey).toBe('id');
  });

  test('extracts column names and types', () => {
    const sql = `
      CREATE TABLE products (
        id INTEGER PRIMARY KEY,
        name VARCHAR(100),
        price DECIMAL(10, 2),
        stock INTEGER
      );
    `;
    
    const result = parseSql(sql);
    
    expect(result.tables[0].columns).toHaveLength(4);
    expect(result.tables[0].columns[1].name).toBe('name');
    expect(result.tables[0].columns[1].type).toBe('VARCHAR(100)');
    expect(result.tables[0].columns[2].type).toBe('DECIMAL(10, 2)');
  });

  test('detects inline PRIMARY KEY', () => {
    const sql = `
      CREATE TABLE users (
        id INTEGER PRIMARY KEY,
        name TEXT
      );
    `;
    
    const result = parseSql(sql);
    
    expect(result.tables[0].primaryKey).toBe('id');
  });

  test('detects inline FOREIGN KEY with REFERENCES', () => {
    const sql = `
      CREATE TABLE orders (
        id INTEGER PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        total DECIMAL(10, 2)
      );
    `;
    
    const result = parseSql(sql);
    
    expect(result.tables[0].foreignKeys).toHaveLength(1);
    expect(result.tables[0].foreignKeys[0].column).toBe('user_id');
    expect(result.tables[0].foreignKeys[0].references.table).toBe('users');
    expect(result.tables[0].foreignKeys[0].references.column).toBe('id');
  });

  test('detects FOREIGN KEY constraint syntax', () => {
    const sql = `
      CREATE TABLE orders (
        id INTEGER PRIMARY KEY,
        user_id INTEGER,
        FOREIGN KEY (user_id) REFERENCES users(id)
      );
    `;
    
    const result = parseSql(sql);
    
    expect(result.tables[0].foreignKeys).toHaveLength(1);
    expect(result.tables[0].foreignKeys[0].column).toBe('user_id');
    expect(result.tables[0].foreignKeys[0].references.table).toBe('users');
  });

  test('handles multiple tables', () => {
    const sql = `
      CREATE TABLE users (
        id INTEGER PRIMARY KEY,
        name TEXT
      );
      
      CREATE TABLE posts (
        id INTEGER PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        title TEXT
      );
    `;
    
    const result = parseSql(sql);
    
    expect(result.tables).toHaveLength(2);
    expect(result.tables[0].name).toBe('users');
    expect(result.tables[1].name).toBe('posts');
    expect(result.tables[1].foreignKeys[0].references.table).toBe('users');
  });

  test('handles IF NOT EXISTS clause', () => {
    const sql = `
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY,
        name TEXT
      );
    `;
    
    const result = parseSql(sql);
    
    expect(result.tables).toHaveLength(1);
    expect(result.tables[0].name).toBe('users');
  });

  test('returns empty tables array for empty input', () => {
    const result = parseSql('');
    
    expect(result.tables).toHaveLength(0);
  });

  test('handles CREATE TABLE without semicolon', () => {
    const sql = `
      CREATE TABLE users (
        id INTEGER PRIMARY KEY,
        name TEXT
      )
    `;
    
    const result = parseSql(sql);
    
    expect(result.tables).toHaveLength(1);
    expect(result.tables[0].name).toBe('users');
  });
});
