import { Table, TablePosition, GridMeta } from '../types';

export class TableRenderer {
  calculateWidth(table: Table): number {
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
    return Math.max(maxLen + 2, 12);
  }

  calculateHeight(table: Table): number {
    return 3 + table.columns.length + 1;
  }

  render(table: Table, x: number, y: number, width: number): {
    lines: string[];
    width: number;
    height: number;
    renderedWidth: number;
    pkPositions: number[];
    fkPositions: number[];
  } {
    const lines: string[] = [];
    const pkPositions: number[] = [];
    const fkPositions: number[] = [];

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

  getColumnY(table: Table, colName: string, y: number): number {
    const idx = table.columns.findIndex(c => c.name === colName);
    return y + 3 + idx;
  }
}