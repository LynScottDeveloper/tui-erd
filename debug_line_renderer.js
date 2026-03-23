const { LineRenderer } = require('./src/renderer/line-renderer');

function createMockTableData() {
  const usersTd = {
    table: {
      name: 'users',
      columns: [{ name: 'id', type: 'INTEGER' }],
      primaryKey: 'id',
      foreignKeys: []
    },
    x: 10,
    y: 0,
    width: 10,
    height: 7
  };
  const authorsTd = {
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
      ]
    },
    x: 60,
    y: 10,
    width: 15,
    height: 8
  };

  return [usersTd, authorsTd];
}

const charGrid = Array(50).fill(null).map(() => Array(100).fill(' '));
const tableBounds = new Set();
const gridMeta = { spacing: { width: 8 }, numTables: { cols: 3 } };
const tableData = createMockTableData();

const lineRenderer = new LineRenderer(gridMeta, charGrid, tableBounds, tableData);

const sourceTd = tableData[1]; // authorsTd at (60, 10)
const targetTd = tableData[0]; // usersTd at (10, 0)
const fk = sourceTd.table.foreignKeys[1];

const origin = { x: sourceTd.x, y: sourceTd.y + 2 }; // (60, 12)
const target = { x: targetTd.x, y: targetTd.y + 1 }; // (10, 1)

console.log('Parameters (6.3 Many-to-Many):');
console.log(`origin: (${origin.x}, ${origin.y})`);
console.log(`target: (${target.x}, ${target.y})`);

lineRenderer.drawLine(origin, target, null, 'left', sourceTd, targetTd, fk);

console.log(`\nGrid content at (11, 1): '${charGrid[1][11]}'`);
console.log(`Grid content at (11, 12): '${charGrid[12][11]}'`);
