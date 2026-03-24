import { Table, TablePosition, LayoutOptions, CellType, Cell, Checkpoint, Grid } from '../types';

export class GridLayoutEngine {
  private maxWidth: number;
  private spacingWidth: number;
  private spacingHeight: number;

  constructor(options: LayoutOptions = {}) {
    this.maxWidth = options.maxWidth || 120;
    this.spacingWidth = options.spacingWidth || 5;
    this.spacingHeight = options.spacingHeight || 3;
  }

  layout(tables: Table[]): { positions: Map<string, TablePosition>; grid: Grid } {
    if (!tables || tables.length === 0) {
      return { positions: new Map(), grid: this.createEmptyGrid() };
    }

    const numTables = tables.length;
    const cols = numTables <= 2 ? numTables : Math.ceil(Math.sqrt(numTables));
    const rows = Math.ceil(numTables / cols);

    const tableWidths = new Map<string, number>(tables.map(t => [t.name, this.calculateTableWidth(t)]));
    const tableHeights = new Map<string, number>(tables.map(t => [t.name, this.getTableHeight(t)]));

    const maxTableWidth = Math.max(...tableWidths.values());
    const maxTableHeight = Math.max(...tableHeights.values());

    const tableCellWidth = maxTableWidth + 2;
    const tableCellHeight = maxTableHeight + 2;

    const gridCellsX = cols * 2 + 1;
    const gridCellsY = rows * 2 + 1;

    const grid = this.createGrid(gridCellsX, gridCellsY, tableCellWidth, tableCellHeight);
    
    this.placeTablesInCells(tables, tableWidths, tableHeights, grid);
    this.calculateCheckpointPositions(grid);
    this.buildGridGraph(grid);

    const positions = new Map<string, TablePosition>();
    for (const table of tables) {
      const pos = grid.tablePositions.get(table.name)!;
      positions.set(table.name, {
        x: pos.x,
        y: pos.y,
        gridCol: pos.cellX * 2,
        gridRow: pos.cellY * 2,
        width: tableWidths.get(table.name) || 10,
        height: tableHeights.get(table.name) || 5,
      });
    }

    return { positions, grid };
  }

  private createEmptyGrid(): Grid {
    return {
      cells: [],
      checkpoints: [],
      tablePositions: new Map(),
      cellWidth: 0,
      cellHeight: 0,
      spacingWidth: this.spacingWidth,
      spacingHeight: this.spacingHeight,
      totalWidth: 0,
      totalHeight: 0,
    };
  }

  private createGrid(cellsX: number, cellsY: number, tableCellWidth: number, tableCellHeight: number): Grid {
    const cells: Cell[][] = [];
    const checkpoints: Checkpoint[] = [];

    const cellWidth = tableCellWidth;
    const cellHeight = tableCellHeight;

    for (let gy = 0; gy < cellsY; gy++) {
      const row: Cell[] = [];
      for (let gx = 0; gx < cellsX; gx++) {
        const isTableCell = gx % 2 === 0 && gy % 2 === 0;
        const cell: Cell = {
          x: gx * cellWidth,
          y: gy * cellHeight,
          width: cellWidth,
          height: cellHeight,
          type: isTableCell ? CellType.TABLE : CellType.SPACING,
          gridX: gx,
          gridY: gy,
        };
        row.push(cell);

        if (!isTableCell) {
          const checkpoint: Checkpoint = {
            x: cell.x + Math.floor(cellWidth / 2),
            y: cell.y + Math.floor(cellHeight / 2),
            gridX: gx,
            gridY: gy,
            neighbors: [],
          };
          checkpoints.push(checkpoint);
          cell.type = CellType.CHECKPOINT;
        }
      }
      cells.push(row);
    }

    const totalWidth = cellsX * cellWidth;
    const totalHeight = cellsY * cellHeight;

    return {
      cells,
      checkpoints,
      tablePositions: new Map(),
      cellWidth,
      cellHeight,
      spacingWidth: this.spacingWidth,
      spacingHeight: this.spacingHeight,
      totalWidth,
      totalHeight,
    };
  }

  private placeTablesInCells(
    tables: Table[],
    tableWidths: Map<string, number>,
    tableHeights: Map<string, number>,
    grid: Grid
  ): void {
    const cols = Math.floor((grid.cells[0].length - 1) / 2);
    const rows = Math.floor(grid.cells.length - 1) / 2;

    for (let i = 0; i < tables.length; i++) {
      const table = tables[i];
      const tableCol = i % cols;
      const tableRow = Math.floor(i / cols);

      const cellX = tableCol * 2;
      const cellY = tableRow * 2;

      const cell = grid.cells[cellY][cellX];
      const tableWidth = tableWidths.get(table.name) || 10;
      const tableHeight = tableHeights.get(table.name) || 5;

      const offsetX = Math.floor((cell.width - tableWidth) / 2);
      const offsetY = Math.floor((cell.height - tableHeight) / 2);

      const x = cell.x + offsetX;
      const y = cell.y + offsetY;

      grid.tablePositions.set(table.name, { cellX, cellY, x, y });
    }
  }

  private calculateCheckpointPositions(grid: Grid): void {
    for (const checkpoint of grid.checkpoints) {
      const cell = grid.cells[checkpoint.gridY][checkpoint.gridX];
      checkpoint.x = cell.x + Math.floor(cell.width / 2);
      checkpoint.y = cell.y + Math.floor(cell.height / 2);
    }
  }

  private buildGridGraph(grid: Grid): void {
    const checkpointMap = new Map<string, Checkpoint>();
    for (const cp of grid.checkpoints) {
      checkpointMap.set(`${cp.gridX},${cp.gridY}`, cp);
    }

    for (const checkpoint of grid.checkpoints) {
      const { gridX, gridY } = checkpoint;
      const neighbors: Checkpoint[] = [];

      const directions = [
        { dx: -1, dy: 0 },
        { dx: 1, dy: 0 },
        { dx: 0, dy: -1 },
        { dx: 0, dy: 1 },
      ];

      for (const { dx, dy } of directions) {
        const key = `${gridX + dx},${gridY + dy}`;
        const neighbor = checkpointMap.get(key);
        if (neighbor) {
          neighbors.push(neighbor);
        }
      }

      checkpoint.neighbors = neighbors;
    }
  }

  private calculateTableWidth(table: Table): number {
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

  private getTableHeight(table: Table): number {
    return 3 + table.columns.length + 1;
  }

  getCheckpointForTableEdge(tableName: string, side: 'left' | 'right' | 'top' | 'bottom'): Checkpoint | null {
    return null;
  }

  findPathBFS(start: Checkpoint, end: Checkpoint): Checkpoint[] {
    const queue: Checkpoint[][] = [];
    const visited = new Set<string>();

    queue.push([start]);
    visited.add(`${start.gridX},${start.gridY}`);

    while (queue.length > 0) {
      const path = queue.shift()!;
      const current = path[path.length - 1];

      if (current === end) {
        return path;
      }

      for (const neighbor of current.neighbors) {
        const key = `${neighbor.gridX},${neighbor.gridY}`;
        if (!visited.has(key)) {
          visited.add(key);
          queue.push([...path, neighbor]);
        }
      }
    }

    return [];
  }
}
