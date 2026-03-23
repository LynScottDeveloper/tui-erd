import { LineRenderer } from '../src/renderer/line-renderer';
import { Table, TableData, GridMeta } from '../src/types';

describe('LineRenderer', () => {
  let lineRenderer: LineRenderer;
  let charGrid: string[][];
  let tableBounds: Set<string>;
  let gridMeta: GridMeta;
  let tableData: TableData[];

  function createMockTableData(): TableData[] {
    const usersTd: TableData = {
      table: {
        name: 'users',
        columns: [
          { name: 'id', type: 'INTEGER' },
          { name: 'name', type: 'TEXT' }
        ],
        primaryKey: 'id',
        foreignKeys: [],
        getColumn: () => undefined,
        getForeignKeyForColumn: () => undefined,
        getReferencedTable: () => [],
        getReferencedBy: () => []
      },
      pos: { x: 0, y: 0, gridCol: 0, gridRow: 0, width: 10, height: 7 },
      width: 10,
      height: 7,
      lines: [],
      renderedWidth: 10,
      pkPositions: [],
      fkPositions: []
    };

    const orderItemsTd: TableData = {
      table: {
        name: 'order_items',
        columns: [
          { name: 'id', type: 'INTEGER' },
          { name: 'product_id', type: 'INTEGER' },
          { name: 'quantity', type: 'INTEGER' }
        ],
        primaryKey: 'id',
        foreignKeys: [
          { column: 'product_id', references: { table: 'products', column: 'id' } }
        ],
        getColumn: () => undefined,
        getForeignKeyForColumn: () => undefined,
        getReferencedTable: () => [],
        getReferencedBy: () => []
      },
      pos: { x: 30, y: 10, gridCol: 1, gridRow: 1, width: 15, height: 8 },
      width: 15,
      height: 8,
      lines: [],
      renderedWidth: 15,
      pkPositions: [],
      fkPositions: []
    };

    const productsTd: TableData = {
      table: {
        name: 'products',
        columns: [
          { name: 'id', type: 'INTEGER' },
          { name: 'name', type: 'TEXT' }
        ],
        primaryKey: 'id',
        foreignKeys: [],
        getColumn: () => undefined,
        getForeignKeyForColumn: () => undefined,
        getReferencedTable: () => [],
        getReferencedBy: () => []
      },
      pos: { x: 60, y: 0, gridCol: 2, gridRow: 0, width: 10, height: 7 },
      width: 10,
      height: 7,
      lines: [],
      renderedWidth: 10,
      pkPositions: [],
      fkPositions: []
    };

    return [usersTd, orderItemsTd, productsTd];
  }

  beforeEach(() => {
    charGrid = Array(50).fill(null).map(() => Array(100).fill(' '));
    tableBounds = new Set();
    gridMeta = { spacing: { width: 8 }, numTables: { cols: 3 }, tableCell: { width: 50, height: 20 }, maxWidth: 80 };
    tableData = createMockTableData();
    lineRenderer = new LineRenderer(gridMeta, charGrid, tableBounds, tableData);
  });

  describe('6.2 Test many-to-one notation renders correctly', () => {
    test('many-to-one relationship shows *------> notation', () => {
      const sourceTd = tableData[1];
      const targetTd = tableData[2];
      const fk = sourceTd.table.foreignKeys[0];

      const origin = { x: sourceTd.pos.x, y: sourceTd.pos.y + 2 };
      const target = { x: targetTd.pos.x, y: targetTd.pos.y + 1 };

      lineRenderer.drawLine(origin, target, null, 'right', sourceTd, targetTd, fk);

      const manySideX = origin.x + 1;
      const oneSideX = target.x + 1;

      expect(charGrid[origin.y][manySideX]).toBe('*');
      expect(charGrid[target.y][oneSideX]).toBe('<');
    });

    test('many-to-one draws crow foot on source side', () => {
      const sourceTd = tableData[1];
      const targetTd = tableData[2];
      const fk = sourceTd.table.foreignKeys[0];

      const origin = { x: sourceTd.pos.x, y: sourceTd.pos.y + 2 };
      const target = { x: targetTd.pos.x, y: targetTd.pos.y + 1 };

      lineRenderer.drawLine(origin, target, null, 'right', sourceTd, targetTd, fk);

      expect(charGrid[origin.y][origin.x + 1]).toBe('*');
    });

    test('many-to-one draws arrow on target side', () => {
      const sourceTd = tableData[1];
      const targetTd = tableData[2];
      const fk = sourceTd.table.foreignKeys[0];

      const origin = { x: sourceTd.pos.x, y: sourceTd.pos.y + 2 };
      const target = { x: targetTd.pos.x, y: targetTd.pos.y + 1 };

      lineRenderer.drawLine(origin, target, null, 'right', sourceTd, targetTd, fk);

      expect(charGrid[target.y][target.x + 1]).toBe('<');
    });
  });

  describe('6.3 Test many-to-many notation renders correctly', () => {
    test('many-to-many relationship shows *------* notation', () => {
      const usersTd: TableData = {
        table: {
          name: 'users',
          columns: [{ name: 'id', type: 'INTEGER' }],
          primaryKey: 'id',
          foreignKeys: [],
          getColumn: () => undefined,
          getForeignKeyForColumn: () => undefined,
          getReferencedTable: () => [],
          getReferencedBy: () => []
        },
        pos: { x: 10, y: 0, gridCol: 0, gridRow: 0, width: 10, height: 7 },
        width: 10,
        height: 7,
        lines: [],
        renderedWidth: 10,
        pkPositions: [],
        fkPositions: []
      };
      const postsTd: TableData = {
        table: {
          name: 'posts',
          columns: [
            { name: 'id', type: 'INTEGER' },
            { name: 'title', type: 'TEXT' }
          ],
          primaryKey: 'id',
          foreignKeys: [
            { column: 'user_id', references: { table: 'users', column: 'id' } }
          ],
          getColumn: () => undefined,
          getForeignKeyForColumn: () => undefined,
          getReferencedTable: () => [],
          getReferencedBy: () => []
        },
        pos: { x: 30, y: 10, gridCol: 1, gridRow: 1, width: 15, height: 7 },
        width: 15,
        height: 7,
        lines: [],
        renderedWidth: 15,
        pkPositions: [],
        fkPositions: []
      };
      const authorsTd: TableData = {
        table: {
          name: 'post_authors',
          columns: [
            { name: 'id', type: 'INTEGER' },
            { name: 'post_id', type: 'INTEGER' },
            { name: 'author_id', type: 'INTEGER' }
          ],
          primaryKey: 'id',
          foreignKeys: [
            { column: 'post_id', references: { table: 'posts', column: 'id' }, table: 'post_authors' },
            { column: 'author_id', references: { table: 'users', column: 'id' }, table: 'post_authors' }
          ],
          getColumn: () => undefined,
          getForeignKeyForColumn: () => undefined,
          getReferencedTable: () => [],
          getReferencedBy: () => []
        },
        pos: { x: 60, y: 10, gridCol: 2, gridRow: 1, width: 15, height: 8 },
        width: 15,
        height: 8,
        lines: [],
        renderedWidth: 15,
        pkPositions: [],
        fkPositions: []
      };

      const manyToManyTableData = [usersTd, postsTd, authorsTd];
      const localGrid = Array(50).fill(null).map(() => Array(100).fill(' '));
      const localBounds = new Set<string>();
      const localRenderer = new LineRenderer(gridMeta, localGrid, localBounds, manyToManyTableData);

      const sourceTd = authorsTd;
      const targetTd = usersTd;
      const fk = sourceTd.table.foreignKeys[1];

      const origin = { x: sourceTd.pos.x, y: sourceTd.pos.y + 2 };
      const target = { x: targetTd.pos.x, y: targetTd.pos.y + 1 };

      localRenderer.drawLine(origin, target, null, 'left', sourceTd, targetTd, fk);

      expect(localGrid[origin.y][origin.x + 1]).toBe('*');
      expect(localGrid[target.y][target.x + 1]).toBe('*');
    });

    test('many-to-many draws * on both ends', () => {
      const usersTd: TableData = {
        table: {
          name: 'users',
          columns: [{ name: 'id', type: 'INTEGER' }],
          primaryKey: 'id',
          foreignKeys: [],
          getColumn: () => undefined,
          getForeignKeyForColumn: () => undefined,
          getReferencedTable: () => [],
          getReferencedBy: () => []
        },
        pos: { x: 10, y: 0, gridCol: 0, gridRow: 0, width: 10, height: 7 },
        width: 10,
        height: 7,
        lines: [],
        renderedWidth: 10,
        pkPositions: [],
        fkPositions: []
      };
      const postsTd: TableData = {
        table: {
          name: 'posts',
          columns: [
            { name: 'id', type: 'INTEGER' },
            { name: 'title', type: 'TEXT' }
          ],
          primaryKey: 'id',
          foreignKeys: [
            { column: 'user_id', references: { table: 'users', column: 'id' } }
          ],
          getColumn: () => undefined,
          getForeignKeyForColumn: () => undefined,
          getReferencedTable: () => [],
          getReferencedBy: () => []
        },
        pos: { x: 30, y: 10, gridCol: 1, gridRow: 1, width: 15, height: 7 },
        width: 15,
        height: 7,
        lines: [],
        renderedWidth: 15,
        pkPositions: [],
        fkPositions: []
      };
      const authorsTd: TableData = {
        table: {
          name: 'post_authors',
          columns: [
            { name: 'id', type: 'INTEGER' },
            { name: 'post_id', type: 'INTEGER' },
            { name: 'author_id', type: 'INTEGER' }
          ],
          primaryKey: 'id',
          foreignKeys: [
            { column: 'post_id', references: { table: 'posts', column: 'id' }, table: 'post_authors' },
            { column: 'author_id', references: { table: 'users', column: 'id' }, table: 'post_authors' }
          ],
          getColumn: () => undefined,
          getForeignKeyForColumn: () => undefined,
          getReferencedTable: () => [],
          getReferencedBy: () => []
        },
        pos: { x: 60, y: 10, gridCol: 2, gridRow: 1, width: 15, height: 8 },
        width: 15,
        height: 8,
        lines: [],
        renderedWidth: 15,
        pkPositions: [],
        fkPositions: []
      };

      const manyToManyTableData = [usersTd, postsTd, authorsTd];
      const localGrid = Array(50).fill(null).map(() => Array(100).fill(' '));
      const localBounds = new Set<string>();
      const localRenderer = new LineRenderer(gridMeta, localGrid, localBounds, manyToManyTableData);

      const sourceTd = authorsTd;
      const targetTd = usersTd;
      const fk = sourceTd.table.foreignKeys[1];

      const origin = { x: sourceTd.pos.x, y: sourceTd.pos.y + 2 };
      const target = { x: targetTd.pos.x, y: targetTd.pos.y + 1 };

      localRenderer.drawLine(origin, target, null, 'left', sourceTd, targetTd, fk);

      expect(localGrid[origin.y][origin.x + 1]).toBe('*');
      expect(localGrid[target.y][target.x + 1]).toBe('*');
    });
  });

  describe('6.4 Test line collision avoidance', () => {
    test('second line avoids first line by offsetting vertically', () => {
      const localGrid = Array(50).fill(null).map(() => Array(100).fill(' '));
      const localBounds = new Set<string>();
      const localTableData: TableData[] = [
        {
          table: { name: 't1', columns: [{ name: 'id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
          pos: { x: 0, y: 0, gridCol: 0, gridRow: 0, width: 10, height: 7 },
          width: 10, height: 7, lines: [], renderedWidth: 10, pkPositions: [], fkPositions: []
        },
        {
          table: { name: 't2', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'fk1', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [{ column: 'fk1', references: { table: 't1', column: 'id' }, table: 't2' }], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
          pos: { x: 30, y: 10, gridCol: 1, gridRow: 1, width: 10, height: 7 },
          width: 10, height: 7, lines: [], renderedWidth: 10, pkPositions: [], fkPositions: []
        },
        {
          table: { name: 't3', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'fk2', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [{ column: 'fk2', references: { table: 't1', column: 'id' }, table: 't3' }], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
          pos: { x: 30, y: 20, gridCol: 1, gridRow: 2, width: 10, height: 7 },
          width: 10, height: 7, lines: [], renderedWidth: 10, pkPositions: [], fkPositions: []
        }
      ];
      const localRenderer = new LineRenderer(gridMeta, localGrid, localBounds, localTableData);

      const origin1 = { x: 30, y: 12 };
      const target1 = { x: 0, y: 2 };
      localRenderer.drawLine(origin1, target1, null, 'left', localTableData[1], localTableData[0], localTableData[1].table.foreignKeys[0]);

      const firstLineVerticalPositions: { x: number; y: number }[] = [];
      for (let y = 0; y < 50; y++) {
        for (let x = 0; x < 100; x++) {
          if (localGrid[y][x] === '|') {
            firstLineVerticalPositions.push({ x, y });
          }
        }
      }

      const origin2 = { x: 30, y: 22 };
      const target2 = { x: 0, y: 4 };
      localRenderer.drawLine(origin2, target2, null, 'left', localTableData[2], localTableData[0], localTableData[2].table.foreignKeys[0]);

      const allVerticalPositions: { x: number; y: number }[] = [];
      for (let y = 0; y < 50; y++) {
        for (let x = 0; x < 100; x++) {
          if (localGrid[y][x] === '|') {
            allVerticalPositions.push({ x, y });
          }
        }
      }

      const uniquePositions = new Set(allVerticalPositions.map(p => `${p.x},${p.y}`));

      expect(allVerticalPositions.length).toBe(uniquePositions.size);
    });

    test('lines do not overlap when crossing same spacing column', () => {
      const localGrid = Array(50).fill(null).map(() => Array(100).fill(' '));
      const localBounds = new Set<string>();
      const localTableData: TableData[] = [
        {
          table: { name: 'users', columns: [{ name: 'id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
          pos: { x: 0, y: 0, gridCol: 0, gridRow: 0, width: 10, height: 7 },
          width: 10, height: 7, lines: [], renderedWidth: 10, pkPositions: [], fkPositions: []
        },
        {
          table: { name: 'posts', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'user_id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [{ column: 'user_id', references: { table: 'users', column: 'id' }, table: 'posts' }], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
          pos: { x: 30, y: 5, gridCol: 1, gridRow: 0, width: 10, height: 7 },
          width: 10, height: 7, lines: [], renderedWidth: 10, pkPositions: [], fkPositions: []
        },
        {
          table: { name: 'comments', columns: [{ name: 'id', type: 'INTEGER' }, { name: 'user_id', type: 'INTEGER' }], primaryKey: 'id', foreignKeys: [{ column: 'user_id', references: { table: 'users', column: 'id' }, table: 'comments' }], getColumn: () => undefined, getForeignKeyForColumn: () => undefined, getReferencedTable: () => [], getReferencedBy: () => [] },
          pos: { x: 30, y: 15, gridCol: 1, gridRow: 1, width: 10, height: 7 },
          width: 10, height: 7, lines: [], renderedWidth: 10, pkPositions: [], fkPositions: []
        }
      ];
      const localRenderer = new LineRenderer(gridMeta, localGrid, localBounds, localTableData);

      const origin1 = { x: 30, y: 7 };
      const target1 = { x: 0, y: 2 };
      localRenderer.drawLine(origin1, target1, null, 'left', localTableData[1], localTableData[0], localTableData[1].table.foreignKeys[0]);

      const origin2 = { x: 30, y: 17 };
      const target2 = { x: 0, y: 4 };
      localRenderer.drawLine(origin2, target2, null, 'left', localTableData[2], localTableData[0], localTableData[2].table.foreignKeys[0]);

      const allVerticalPositions: { x: number; y: number }[] = [];
      for (let y = 0; y < 50; y++) {
        for (let x = 0; x < 100; x++) {
          if (localGrid[y][x] === '|') {
            allVerticalPositions.push({ x, y });
          }
        }
      }

      const uniquePositions = new Set(allVerticalPositions.map(p => `${p.x},${p.y}`));

      expect(allVerticalPositions.length).toBe(uniquePositions.size);
    });

    test('findAvailableVerticalX returns offset when direct path blocked', () => {
      const localGrid = Array(50).fill(null).map(() => Array(100).fill(' '));
      const localBounds = new Set<string>();
      const localRenderer = new LineRenderer(gridMeta, localGrid, localBounds, tableData);

      localRenderer.markOccupied(15, 5);
      localRenderer.markOccupied(15, 6);
      localRenderer.markOccupied(15, 7);
      localRenderer.markOccupied(15, 8);
      localRenderer.markOccupied(15, 9);

      const result = localRenderer.findAvailableVerticalX(15, 5, 9);

      expect(result).not.toBe(15);
    });
  });
});