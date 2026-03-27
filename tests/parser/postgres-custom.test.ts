import * as fs from 'fs';
import * as path from 'path';
import { PostgresAdapter } from '../../src/parser/adapters/postgres-adapter';

describe('PostgresAdapter Custom Types and Indexes', () => {
  it('should parse custom types and link indexes to columns', () => {
    const sqlContent = fs.readFileSync(path.join(__dirname, '../fixtures/full-postgres-schema.sql'), 'utf-8');
    const parser = new PostgresAdapter();
    const ir = parser.parse(sqlContent);

    // Verify custom type
    expect(ir.customTypes).toBeDefined();
    expect(ir.customTypes!.length).toBe(1);
    expect(ir.customTypes![0]).toEqual({
      name: 'user_status',
      kind: 'ENUM',
      values: ['active', 'inactive', 'banned']
    });

    // Verify index definition
    expect(ir.indexes).toBeDefined();
    expect(ir.indexes!.length).toBe(2);
    expect(ir.indexes![0].name).toBe('idx_users_email');
    expect(ir.indexes![0].table).toBe('users');
    expect(ir.indexes![0].columns).toEqual(['email']);

    // Verify linked indexes to columns
    const userTable = ir.tables.find(t => t.name === 'users');
    expect(userTable).toBeDefined();
    
    const emailCol = userTable!.columns.find(c => c.name === 'email');
    expect(emailCol).toBeDefined();
    expect(emailCol!.indexed).toBe(true);
    expect(emailCol!.indexName).toBe('idx_users_email');

    // Verify custom type linked to column
    const statusCol = userTable!.columns.find(c => c.name === 'status');
    expect(statusCol).toBeDefined();
    expect(statusCol!.customType).toBeDefined();
    expect(statusCol!.customType!.name).toBe('user_status');
    expect(statusCol!.customType!.values).toEqual(['active', 'inactive', 'banned']);

    const postsTable = ir.tables.find(t => t.name === 'posts');
    const userIdCol = postsTable!.columns.find(c => c.name === 'user_id');
    expect(userIdCol!.indexed).toBe(true);
    expect(userIdCol!.indexName).toBe('idx_posts_user_id');
  });
});
