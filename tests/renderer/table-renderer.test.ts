import { TableRenderer } from '../../src/renderer/table-renderer';
import { Table } from '../../src/types';

describe('TableRenderer', () => {
  let renderer: TableRenderer;

  beforeEach(() => {
    renderer = new TableRenderer();
  });

  describe('calculateWidth', () => {
    test('calculates width based on table name and columns', () => {
      const table = new Table('users', [
        { name: 'id', type: 'INT' },
        { name: 'username', type: 'TEXT' }
      ], 'id');
      const width = renderer.calculateWidth(table);
      expect(width).toBeGreaterThanOrEqual('username'.length);
      expect(width).toBeGreaterThanOrEqual(12);
    });
  });

  describe('render', () => {
    test('renders simple table', () => {
      const table = new Table('users', [{ name: 'id', type: 'INT' }], 'id');
      const width = renderer.calculateWidth(table);
      const result = renderer.render(table, 0, 0, width);
      
      expect(result.lines).toHaveLength(5); // top + header + sep + col + bottom
      expect(result.lines[1]).toContain('USERS');
      expect(result.lines[3]).toContain('* id');
      expect(result.pkPositions).toContain(0);
    });

    test('renders table with foreign keys', () => {
      const table = new Table('posts', [
        { name: 'id', type: 'INT' },
        { name: 'user_id', type: 'INT' }
      ], 'id', [{ column: 'user_id', references: { table: 'users', column: 'id' } }]);
      const width = renderer.calculateWidth(table);
      const result = renderer.render(table, 0, 0, width);
      
      expect(result.lines[4]).toContain('user_id (FK)');
      expect(result.fkPositions).toContain(1);
    });
  });

  describe('renderDetail', () => {
    test('renders detail table with multiple columns', () => {
      const table = new Table('users', [
        { name: 'id', type: 'INT', nullable: false },
        { name: 'email', type: 'TEXT', unique: true, defaultValue: 'none@example.com' }
      ], 'id');
      const result = renderer.renderDetail(table, 0, 0);
      
      expect(result.lines).toHaveLength(8); // top + name + sep + header + header-sep + col1 + col2 + bottom
      expect(result.lines[1]).toContain('USERS');
      expect(result.lines[3]).toContain('Name');
      expect(result.lines[3]).toContain('Type');
      expect(result.lines[5]).toContain('* id');
      expect(result.lines[5]).toContain('NOT NULL');
      expect(result.lines[6]).toContain('YES'); // unique
      expect(result.lines[6]).toContain('none@example.com');
    });
  });

  describe('getColumnY', () => {
    test('returns correct Y coordinate for column', () => {
      const table = new Table('users', [
        { name: 'id', type: 'INT' },
        { name: 'name', type: 'TEXT' }
      ], 'id');
      const y = renderer.getColumnY(table, 'name', 10);
      expect(y).toBe(10 + 3 + 1); // startY + headerRows + columnIndex
    });
  });
});
