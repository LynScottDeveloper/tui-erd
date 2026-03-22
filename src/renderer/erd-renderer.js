const { TableRenderer } = require('./table-renderer');
const { LineRenderer } = require('./line-renderer');

class ERDRenderer {
  constructor(options = {}) {
    this.colorEnabled = options.color !== false;
    this.tableRenderer = new TableRenderer();
  }

  render(tables, positions, gridMeta) {
    if (!tables || tables.length === 0) {
      return 'No tables found in schema.';
    }

    const tableData = tables.map(table => {
      const pos = positions.get(table.name);
      const width = this.tableRenderer.calculateWidth(table);
      const rendered = this.tableRenderer.render(table, pos.x, pos.y, width);
      return {
        table,
        pos,
        width,
        ...rendered,
      };
    });

    return this.formatOutput(tableData, gridMeta);
  }

  formatOutput(tableData, gridMeta) {
    const maxY = Math.max(...tableData.map(t => t.pos.y + t.height));
    const maxX = gridMeta ? gridMeta.maxWidth + 50 : 150;

    const charGrid = [];
    for (let y = 0; y < maxY + 20; y++) {
      charGrid.push(new Array(maxX).fill(' '));
    }

    const tableBounds = new Set();
    for (const td of tableData) {
      for (let row = 0; row < td.lines.length; row++) {
        for (let col = 0; col < td.lines[row].length; col++) {
          charGrid[td.pos.y + row][td.pos.x + col] = td.lines[row][col];
          tableBounds.add(`${td.pos.x + col},${td.pos.y + row}`);
        }
      }
    }

    const lineRenderer = new LineRenderer(gridMeta, charGrid, tableBounds, tableData);

    for (const td of tableData) {
      for (const fk of td.table.foreignKeys) {
        const refTd = tableData.find(t => t.table.name === fk.references.table);
        if (!refTd) continue;

        const fkY = this.tableRenderer.getColumnY(td.table, fk.column, td.pos.y);
        const pkY = this.tableRenderer.getColumnY(refTd.table, fk.references.column, refTd.pos.y);

        const originX = td.pos.x + td.renderedWidth;
        const targetX = refTd.pos.x + refTd.renderedWidth;
        const direction = targetX < originX ? 'left' : 'right';

        lineRenderer.drawLine(
          { x: originX, y: fkY },
          { x: targetX, y: pkY },
          fk.column,
          direction,
          td,
          refTd
        );
      }
    }

    const lines = [];
    for (let y = 0; y < charGrid.length; y++) {
      const line = charGrid[y].join('');
      if (line.trim()) {
        lines.push(line.trimEnd());
      }
    }

    return lines.join('\n');
  }
}

module.exports = { ERDRenderer };
