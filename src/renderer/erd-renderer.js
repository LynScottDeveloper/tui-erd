const chalk = require('chalk');

const THEMES = {
  dark: {
    tableName: chalk.cyan.bold,
    primaryKey: chalk.yellow.bold,
    foreignKey: chalk.magenta,
    column: chalk.white,
  },
  light: {
    tableName: chalk.blue.bold,
    primaryKey: chalk.yellow.bold,
    foreignKey: chalk.cyan,
    column: chalk.black,
  },
};

class ERDRenderer {
  constructor(options = {}) {
    this.colorEnabled = options.color !== false;
    this.theme = THEMES[options.theme] || THEMES.dark;
  }

  render(tables, positions) {
    if (!tables || tables.length === 0) {
      return 'No tables found in schema.';
    }

    const tableData = tables.map(table => {
      const pos = positions.get(table.name);
      const width = this.calculateTableWidth(table);
      return {
        table,
        pos,
        width,
        height: this.calculateTableHeight(table),
        renderedLines: this.renderTable(table, width),
      };
    });

    return this.formatOutput(tableData);
  }

  calculateTableWidth(table) {
    let maxLen = table.name.length;
    for (const col of table.columns) {
      let colStr = col.name;
      const isFK = table.foreignKeys.some(fk => fk.column === col.name);
      if (isFK) {
        colStr += ' (FK)';
      }
      if (colStr.length > maxLen) {
        maxLen = colStr.length;
      }
    }
    return Math.max(maxLen, 10);
  }

  calculateTableHeight(table) {
    return 3 + table.columns.length + 1;
  }

  renderTable(table, width) {
    const lines = [];

    lines.push('+' + '-'.repeat(width) + '+');

    const headerText = ' ' + table.name.toUpperCase().padEnd(width) + ' ';
    lines.push('|' + headerText + '|');

    lines.push('+' + '-'.repeat(width) + '+');

    for (const col of table.columns) {
      const isPK = table.primaryKey === col.name;
      const isFK = table.foreignKeys.some(fk => fk.column === col.name);

      let colDisplay = col.name;
      if (isPK) {
        colDisplay = '* ' + col.name;
      } else if (isFK) {
        colDisplay = col.name + ' (FK)';
      }

      const colLine = ' ' + colDisplay.padEnd(width) + ' ';
      lines.push('|' + colLine + '|');
    }

    lines.push('+' + '-'.repeat(width) + '+');

    return lines;
  }

  formatOutput(tableData) {
    const maxY = Math.max(...tableData.map(t => t.pos.y + t.height));
    const maxX = Math.max(...tableData.map(t => t.pos.x + t.width + 50), 200);
    
    const charGrid = [];
    for (let y = 0; y < maxY + 60; y++) {
      charGrid.push(new Array(maxX).fill(' '));
    }

    const tableBounds = new Set();
    for (const td of tableData) {
      for (let row = 0; row < td.renderedLines.length; row++) {
        for (let col = 0; col < td.renderedLines[row].length; col++) {
          charGrid[td.pos.y + row][td.pos.x + col] = td.renderedLines[row][col];
          tableBounds.add(`${td.pos.x + col},${td.pos.y + row}`);
        }
      }
    }

    for (const td of tableData) {
      for (const fk of td.table.foreignKeys) {
        const refTd = tableData.find(t => t.table.name === fk.references.table);
        if (!refTd) continue;
        this.drawConnector(charGrid, td, refTd, fk, tableBounds);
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

  getColumnY(td, colName) {
    const idx = td.table.columns.findIndex(c => c.name === colName);
    return td.pos.y + 3 + idx;
  }

  place(charGrid, x, y, ch, tableBounds) {
    if (y < 0 || y >= charGrid.length || x < 0 || x >= charGrid[0].length) {
      return;
    }
    if (tableBounds.has(`${x},${y}`)) {
      return;
    }
    if (charGrid[y][x] === ' ') {
      charGrid[y][x] = ch;
    }
  }

  drawConnector(charGrid, sourceTd, targetTd, fk, tableBounds) {
    const sourceY = this.getColumnY(sourceTd, fk.column);
    const targetY = this.getColumnY(targetTd, fk.references.column);

    const sourceRight = sourceTd.pos.x + sourceTd.width;
    const targetRight = targetTd.pos.x + targetTd.width;
    const targetLeft = targetTd.pos.x;

    const sourceX = sourceRight + 2;
    const targetX = targetRight + 2;

    for (let x = sourceRight + 1; x <= sourceX; x++) {
      this.place(charGrid, x, sourceY, '-', tableBounds);
    }

    const minY = Math.min(sourceY, targetY);
    const maxY = Math.max(sourceY, targetY);
    for (let y = minY + 1; y < maxY; y++) {
      this.place(charGrid, sourceX, y, '|', tableBounds);
    }
    for (let y = minY + 1; y < maxY; y++) {
      this.place(charGrid, targetX, y, '|', tableBounds);
    }

    for (let x = targetX; x >= targetLeft + targetTd.width + 1; x--) {
      this.place(charGrid, x, targetY, '-', tableBounds);
    }

    const midX = Math.floor((sourceX + targetX) / 2);
    for (let x = Math.min(sourceX, targetX) + 1; x <= Math.max(sourceX, targetX) - 1; x++) {
      this.place(charGrid, x, minY, '-', tableBounds);
    }

    this.place(charGrid, sourceX, sourceY, '+', tableBounds);
    this.place(charGrid, sourceX, minY, '+', tableBounds);
    this.place(charGrid, targetX, minY, '+', tableBounds);
    this.place(charGrid, targetX, targetY, '+', tableBounds);

    const label = fk.column;
    const labelY = minY - 1;
    if (labelY >= 0) {
      const labelX = midX - Math.floor(label.length / 2);
      for (let i = 0; i < label.length; i++) {
        const x = labelX + i;
        if (x >= 0 && x < charGrid[0].length) {
          this.place(charGrid, x, labelY, label[i], tableBounds);
        }
      }
    }
  }
}

module.exports = { ERDRenderer };
