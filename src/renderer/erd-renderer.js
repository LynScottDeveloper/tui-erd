const chalk = require('chalk');

const THEMES = {
  dark: {
    tableName: chalk.cyan.bold,
    primaryKey: chalk.yellow.bold,
    foreignKey: chalk.magenta,
    column: chalk.white,
    border: chalk.gray,
    line: chalk.gray,
    fkLabel: chalk.magenta.dim,
  },
  light: {
    tableName: chalk.blue.bold,
    primaryKey: chalk.yellow.bold,
    foreignKey: chalk.cyan,
    column: chalk.black,
    border: chalk.gray,
    line: chalk.gray,
    fkLabel: chalk.cyan.dim,
  },
};

const BOX_CHARS = {
  topLeft: '+',
  topRight: '+',
  bottomLeft: '+',
  bottomRight: '+',
  horizontal: '-',
  vertical: '|',
  teeDown: '+',
  teeUp: '+',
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

    const output = [];

    for (const table of tables) {
      const pos = positions.get(table.name);
      const tableOutput = this.renderTable(table);
      output.push({ table, output: tableOutput, pos });
    }

    return this.formatOutput(output, tables, positions);
  }

  formatOutput(tableOutputs, tables, positions) {
    const lines = [];
    
    const maxTableWidth = Math.max(...tableOutputs.map(t => t.output[0].length));
    
    for (const tableOutput of tableOutputs) {
      for (let i = 0; i < tableOutput.output.length; i++) {
        const lineIndex = tableOutput.pos.y + i;
        while (lines.length <= lineIndex) {
          lines.push('');
        }
        
        const paddedLine = tableOutput.output[i];
        if (lines[lineIndex]) {
          lines[lineIndex] += '  ' + paddedLine;
        } else {
          lines[lineIndex] = paddedLine;
        }
      }
    }

    return lines.join('\n');
  }

  renderTable(table) {
    const width = this.getTableWidth(table);
    const lines = [];

    lines.push(BOX_CHARS.topLeft + BOX_CHARS.horizontal.repeat(width) + BOX_CHARS.topRight);

    let header;
    if (this.colorEnabled) {
      header = BOX_CHARS.vertical + ' ' + this.theme.tableName(table.name.toUpperCase().padEnd(width)) + ' ' + BOX_CHARS.vertical;
    } else {
      header = BOX_CHARS.vertical + ' ' + table.name.toUpperCase().padEnd(width) + ' ' + BOX_CHARS.vertical;
    }
    lines.push(header);

    lines.push(BOX_CHARS.teeDown + BOX_CHARS.horizontal.repeat(width) + BOX_CHARS.teeUp);

    for (const col of table.columns) {
      const isPK = table.primaryKey === col.name;
      const isFK = table.foreignKeys.some(fk => fk.column === col.name);

      let colDisplay = col.name;
      if (isPK) {
        colDisplay = '* ' + col.name;
      } else if (isFK) {
        colDisplay = col.name + ' (FK)';
      }

      const colLine = colDisplay.padEnd(width) + ' ';
      let line;
      if (this.colorEnabled) {
        if (isPK) {
          line = BOX_CHARS.vertical + ' ' + this.theme.primaryKey(colLine) + ' ' + BOX_CHARS.vertical;
        } else if (isFK) {
          line = BOX_CHARS.vertical + ' ' + this.theme.foreignKey(colLine) + ' ' + BOX_CHARS.vertical;
        } else {
          line = BOX_CHARS.vertical + ' ' + this.theme.column(colLine) + ' ' + BOX_CHARS.vertical;
        }
      } else {
        line = BOX_CHARS.vertical + ' ' + colLine + ' ' + BOX_CHARS.vertical;
      }
      lines.push(line);
    }

    lines.push(BOX_CHARS.bottomLeft + BOX_CHARS.horizontal.repeat(width) + BOX_CHARS.bottomRight);

    return lines;
  }

  getTableWidth(table) {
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
}

module.exports = { ERDRenderer };
