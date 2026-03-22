class TableRenderer {
  calculateWidth(table) {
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

  calculateHeight(table) {
    return 3 + table.columns.length + 1;
  }

  render(table, x, y, width) {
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

    return {
      lines,
      width,
      height: lines.length,
      renderedWidth: Math.max(...lines.map(l => l.length)),
    };
  }

  getColumnY(table, colName, y) {
    const idx = table.columns.findIndex(c => c.name === colName);
    return y + 3 + idx;
  }
}

module.exports = { TableRenderer };
