import { ERDRenderer } from '../../src/renderer/erd-renderer';
import { LayoutEngine } from '../../src/layout/layout-engine';
import { Table } from '../../src/types';

describe('ERDRenderer Unit Tests', () => {
  let renderer: ERDRenderer;
  let layoutEngine: LayoutEngine;

  beforeEach(() => {
    renderer = new ERDRenderer({ color: false });
    layoutEngine = new LayoutEngine({ maxWidth: 80, random: false });
  });

  describe('render', () => {
    test('returns message for empty tables', () => {
      const output = renderer.render([], new Map(), { cells: [], checkpoints: [], tablePositions: new Map(), cellWidth: 0, cellHeight: 0, spacingWidth: 0, spacingHeight: 0, totalWidth: 0, totalHeight: 0 });
      expect(output).toBe('No tables found in schema.');
    });

    test('renders a single table', () => {
      const tables = [new Table('users', [{ name: 'id', type: 'INT' }], 'id')];
      const { positions, grid } = layoutEngine.layout(tables);
      const output = renderer.render(tables, positions, grid);
      expect(output).toContain('USERS');
      expect(output).toContain('id');
    });

    test('renders multiple tables with relationships', () => {
      const users = new Table('users', [{ name: 'id', type: 'INT' }], 'id');
      const posts = new Table('posts', [
        { name: 'id', type: 'INT' },
        { name: 'user_id', type: 'INT' }
      ], 'id', [{ column: 'user_id', references: { table: 'users', column: 'id' } }]);
      
      const tables = [users, posts];
      const { positions, grid } = layoutEngine.layout(tables);
      const output = renderer.render(tables, positions, grid);
      
      expect(output).toContain('USERS');
      expect(output).toContain('POSTS');
      // Should contain relationship line characters
      expect(output).toMatch(/[|+-]/);
    });

    test('renders with stats enabled', () => {
      renderer = new ERDRenderer({ color: false, stats: true });
      const tables = [new Table('users', [{ name: 'id', type: 'INT' }], 'id')];
      const { positions, grid } = layoutEngine.layout(tables);
      const output = renderer.render(tables, positions, grid);
      
      expect(output).toContain('Schema Stats:');
      expect(output).toContain('Tables:         1');
    });

    test('renders with debug mode enabled', () => {
      renderer = new ERDRenderer({ color: false, debug: true });
      const tables = [
        new Table('users', [{ name: 'id', type: 'INT' }], 'id'),
        new Table('posts', [{ name: 'id', type: 'INT' }], 'id')
      ];
      const { positions, grid } = layoutEngine.layout(tables);
      const output = renderer.render(tables, positions, grid);
      
      // Ruler should be present
      expect(output).toContain('---------1');
      // Debug markers should be present
      expect(output).toContain('@');
      expect(output).toContain('+');
    });
  });

  describe('calculateStats', () => {
    test('calculates correct stats', () => {
      const users = new Table('users', [{ name: 'id', type: 'INT' }, { name: 'name', type: 'TEXT' }], 'id');
      const posts = new Table('posts', [
        { name: 'id', type: 'INT' },
        { name: 'user_id', type: 'INT' }
      ], 'id', [{ column: 'user_id', references: { table: 'users', column: 'id' } }]);
      
      const tables = [users, posts];
      // Accessing private method for unit testing
      const stats = (renderer as any).calculateStats(tables, 'sqlite');
      
      expect(stats.tables).toBe(2);
      expect(stats.columns).toBe(4);
      expect(stats.relationships).toBe(1);
    });
  });
});
