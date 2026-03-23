class TableRenderer {
  calculateWidth(table) {
    let maxLen = table.name.length;
    for (const col of table.columns) {
      let colStr = col.name;
      const isPK = table.primaryKey === col.name;
      const isFK = table.foreignKeys.some(fk => fk.column === col.name);
      
      if (isPK) {
        colStr = '* ' + col.name;
      } else if (isFK) {
        colStr = col.name + ' (FK)';
      }
      
      if (colStr.length > maxLen) {
        maxLen = colStr.length;
      }
    }
    // Add 2 for internal padding (1 space on each side)
    return Math.max(maxLen + 2, 12);
  }

  calculateHeight(table) {
    return 3 + table.columns.length + 1;
  }

  render(table, x, y, width) {
    const lines = [];
    const pkPositions = [];
    const fkPositions = [];

    // Table width is the width of the content INCLUDING padding, the box is width + 2 characters wide.
    const horizontalLine = '+' + '-'.repeat(width) + '+';
    lines.push(horizontalLine);

    const headerText = (' ' + table.name.toUpperCase()).padEnd(width);
    lines.push('|' + headerText + '|');

    lines.push(horizontalLine);

    for (let colIdx = 0; colIdx < table.columns.length; colIdx++) {
      const col = table.columns[colIdx];
      const isPK = table.primaryKey === col.name;
      const isFK = table.foreignKeys.some(fk => fk.column === col.name);

      let colDisplay = col.name;
      if (isPK) {
        colDisplay = '* ' + col.name;
        pkPositions.push(colIdx);
      } else if (isFK) {
        colDisplay = col.name + ' (FK)';
        fkPositions.push(colIdx);
      }

      const colLine = (' ' + colDisplay).padEnd(width);
      lines.push('|' + colLine + '|');
    }

    lines.push(horizontalLine);

    return {
      lines,
      width,
      height: lines.length,
      renderedWidth: width + 2,
      pkPositions,
      fkPositions,
    };
  }

  getColumnY(table, colName, y) {
    const idx = table.columns.findIndex(c => c.name === colName);
    // idx + 3 because: border(0), header(1), border(2), first column(3)
    return y + 3 + idx;
  }
}

module.exports = { TableRenderer };
