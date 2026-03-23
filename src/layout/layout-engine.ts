import { Table, TablePosition, GridMeta, LayoutOptions } from '../types';

export class LayoutEngine {
  private maxWidth: number;
  private spacingWidth: number;
  private spacingHeight: number;

  constructor(options: LayoutOptions = {}) {
    this.maxWidth = options.maxWidth || 120;
    this.spacingWidth = options.spacingWidth || 8;
    this.spacingHeight = options.spacingHeight || 3;
  }

  layout(tables: Table[]): { positions: Map<string, TablePosition>; gridMeta: GridMeta | null } {
    if (!tables || tables.length === 0) {
      return { positions: new Map(), gridMeta: null };
    }

    const tableWidths = new Map<string, number>(tables.map(t => [t.name, this.calculateTableWidth(t)]));
    const tableHeights = new Map<string, number>(tables.map(t => [t.name, this.getTableHeight(t)]));

    const numTables = tables.length;
    const cols = numTables <= 2 ? numTables : Math.ceil(Math.sqrt(numTables));
    const rows = Math.ceil(numTables / cols);

    const maxTableWidth = Math.max(...tableWidths.values());
    const maxTableHeight = Math.max(...tableHeights.values());

    const gridMeta: GridMeta = {
      numTables: { cols, rows },
      tableCell: { width: maxTableWidth, height: maxTableHeight },
      spacing: { width: this.spacingWidth, height: this.spacingHeight },
      maxWidth: this.maxWidth,
    };

    const positions = this.createGridLayout(tables, tableWidths, tableHeights, gridMeta);

    return { positions, gridMeta };
  }

  calculateTableWidth(table: Table): number {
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

  getTableHeight(table: Table): number {
    return 3 + table.columns.length + 1;
  }

  private createGridLayout(
    tables: Table[],
    tableWidths: Map<string, number>,
    tableHeights: Map<string, number>,
    gridMeta: GridMeta
  ): Map<string, TablePosition> {
    const positions = new Map<string, TablePosition>();
    const { cols, rows } = gridMeta.numTables;
    const { width: tableCellWidth, height: tableCellHeight } = gridMeta.tableCell;
    const { width: spacingWidth, height: spacingHeight } = gridMeta.spacing;

    const gridWidth = cols * tableCellWidth + (cols - 1) * spacingWidth;
    const extraSpace = Math.max(0, this.maxWidth - gridWidth);
    const spacingExpand = cols > 1 ? Math.floor(extraSpace / (cols - 1)) : 0;
    const maxSpacingExpand = 30;
    const effectiveSpacingWidth = spacingWidth + Math.min(spacingExpand, maxSpacingExpand);

    const totalGridWidth = cols * tableCellWidth + (cols - 1) * effectiveSpacingWidth;
    const startX = Math.floor((this.maxWidth - totalGridWidth) / 2);

    for (let i = 0; i < tables.length; i++) {
      const table = tables[i];
      const tableCol = i % cols;
      const tableRow = Math.floor(i / cols);

      const x = startX + tableCol * (tableCellWidth + effectiveSpacingWidth);
      const y = tableRow * (tableCellHeight + spacingHeight);

      positions.set(table.name, {
        x,
        y,
        gridCol: tableCol * 2,
        gridRow: tableRow * 2,
        width: tableWidths.get(table.name) || 10,
        height: tableHeights.get(table.name) || 5,
      });
    }

    return positions;
  }
}