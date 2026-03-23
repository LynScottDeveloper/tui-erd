const { TableRenderer } = require('./table-renderer');
const { LineRenderer } = require('./line-renderer');

class ERDRenderer {
  constructor(options = {}) {
    this.colorEnabled = options.color !== false;
    this.statsEnabled = options.stats === true;
    this.tableRenderer = new TableRenderer();
  }

  render(tables, positions, gridMeta, options = {}) {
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

    const output = this.formatOutput(tableData, gridMeta);

    if (this.statsEnabled) {
      const stats = this.calculateStats(tables, options.dbType || 'sqlite');
      return output + this.formatStats(stats);
    }

    return output;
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

        // Calculate all 4 possible connection pairs: (left|right) to (left|right)
        const sourceLeft = td.pos.x;
        const sourceRight = td.pos.x + td.renderedWidth;
        const targetLeft = refTd.pos.x;
        const targetRight = refTd.pos.x + refTd.renderedWidth;

        const options = [
          { sX: sourceRight, sSide: 'right', tX: targetLeft, tSide: 'left' },
          { sX: sourceRight, sSide: 'right', tX: targetRight, tSide: 'right' },
          { sX: sourceLeft, sSide: 'left', tX: targetLeft, tSide: 'left' },
          { sX: sourceLeft, sSide: 'left', tX: targetRight, tSide: 'right' }
        ];

        // Preference: avoid x=0 for left connections if possible, avoid grid right edge
        const bestOption = options.sort((a, b) => {
          const distA = Math.abs(a.sX - a.tX);
          const distB = Math.abs(b.sX - b.tX);
          
          // Penality for far left/right edges
          const penaltyA = (a.sSide === 'left' && a.sX < 5 ? 50 : 0) + (a.tSide === 'left' && a.tX < 5 ? 50 : 0);
          const penaltyB = (b.sSide === 'left' && b.sX < 5 ? 50 : 0) + (b.tSide === 'left' && b.tX < 5 ? 50 : 0);

          return (distA + penaltyA) - (distB + penaltyB);
        })[0];

        const direction = bestOption.tX < bestOption.sX ? 'left' : 'right';

        lineRenderer.drawLine(
          { x: bestOption.sX, y: fkY, side: bestOption.sSide },
          { x: bestOption.tX, y: pkY, side: bestOption.tSide },
          fk.column,
          direction,
          td,
          refTd,
          fk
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

    if (this.colorEnabled) {
      return '\n\n' + this.applyColors(lines, tableData) + '\n\n';
    }

    return '\n\n' + lines.join('\n') + '\n\n';
  }

  applyColors(lines, tableData) {
    const PK_COLOR = '\x1b[38;5;82m';
    const FK_COLOR = '\x1b[38;5;75m';
    const RESET = '\x1b[0m';

    const result = [];
    for (const line of lines) {
      let coloredLine = line;
      
      if (line.includes('*')) {
        const match = line.match(/(\| \*) /);
        if (match) {
          coloredLine = coloredLine.replace(/\| \* /g, '| ' + PK_COLOR + '* ' + RESET);
        }
      }
      
      if (line.includes('(FK)')) {
        coloredLine = coloredLine.replace(/\(FK\)/g, FK_COLOR + '(FK)' + RESET);
      }
      
      result.push(coloredLine);
    }

    return result.join('\n');
  }

  calculateStats(tables, dbType) {
    const tableCount = tables.length;
    let relationshipCount = 0;
    let columnCount = 0;

    for (const table of tables) {
      relationshipCount += table.foreignKeys.length;
      columnCount += table.columns.length;
    }

    return {
      dbType,
      tables: tableCount,
      relationships: relationshipCount,
      columns: columnCount,
    };
  }

  formatStats(stats) {
    const labelWidth = 15;
    const lines = [];
    lines.push('');
    lines.push('Schema Stats:');
    lines.push(`  ${'Database:'.padEnd(labelWidth)} ${stats.dbType}`);
    lines.push(`  ${'Tables:'.padEnd(labelWidth)} ${stats.tables}`);
    lines.push(`  ${'Relationships:'.padEnd(labelWidth)} ${stats.relationships}`);
    lines.push(`  ${'Columns:'.padEnd(labelWidth)} ${stats.columns}`);
    return lines.join('\n');
  }
}

module.exports = { ERDRenderer };
