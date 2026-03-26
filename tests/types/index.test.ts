import { Table, Column, ForeignKey } from '../../src/types';

describe('Table Model', () => {
  const columns: Column[] = [
    { name: 'id', type: 'INT', nullable: false },
    { name: 'name', type: 'TEXT' }
  ];
  const foreignKeys: ForeignKey[] = [
    { column: 'id', references: { table: 'other', column: 'oid' } }
  ];

  describe('constructor', () => {
    it('should initialize properties correctly', () => {
      const table = new Table('users', columns, 'id', foreignKeys);
      expect(table.name).toBe('users');
      expect(table.columns).toHaveLength(2);
      expect(table.primaryKey).toBe('id');
      expect(table.foreignKeys).toHaveLength(1);
    });

    it('should handle default arguments', () => {
      const table = new Table('users');
      expect(table.columns).toEqual([]);
      expect(table.primaryKey).toBeNull();
      expect(table.foreignKeys).toEqual([]);
    });
  });

  describe('methods', () => {
    let table: Table;
    beforeEach(() => {
      table = new Table('users', columns, 'id', foreignKeys);
    });

    it('getColumn should return column by name', () => {
      expect(table.getColumn('id')).toBeDefined();
      expect(table.getColumn('nonexistent')).toBeUndefined();
    });

    it('getForeignKeyForColumn should return FK by column name', () => {
      expect(table.getForeignKeyForColumn('id')).toBeDefined();
      expect(table.getForeignKeyForColumn('name')).toBeUndefined();
    });

    it('getReferencedTable should return unique table names', () => {
      const fks: ForeignKey[] = [
        { column: 'a', references: { table: 'T1', column: 'id' } },
        { column: 'b', references: { table: 'T1', column: 'id' } },
        { column: 'c', references: { table: 'T2', column: 'id' } }
      ];
      const multiFkTable = new Table('test', [], null, fks);
      const referenced = multiFkTable.getReferencedTable();
      expect(referenced).toContain('T1');
      expect(referenced).toContain('T2');
      expect(referenced).toHaveLength(2);
    });
    
    it('getReferencedBy should return referenced table names', () => {
      expect(table.getReferencedBy()).toContain('other');
    });
  });
});
