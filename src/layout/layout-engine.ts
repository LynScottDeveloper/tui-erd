import { Table, TablePosition, LayoutOptions, Grid, CellType, Cell, Checkpoint } from '../types';
import { findPathBFS } from '../utils/pathfinding';

export class LayoutEngine {
  private maxWidth: number;
  private defaultSpacingWidth: number;
  private defaultSpacingHeight: number;

  constructor(options: LayoutOptions = {}) {
    this.maxWidth = options.maxWidth || 120;
    this.defaultSpacingWidth = options.spacingWidth || 10;
    this.defaultSpacingHeight = options.spacingHeight || 4;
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

    // Dynamically adjust spacing to fill maxWidth better
    const totalTableWidth = cols * tableCellWidth;
    const remainingWidth = Math.max(0, this.maxWidth - totalTableWidth);
    const spacingWidth = Math.min(
      Math.floor(remainingWidth / (cols + 1)),
      25 // Cap spacing to avoid excessive gaps
    );
    const effectiveSpacingWidth = Math.max(spacingWidth, this.defaultSpacingWidth);

    // Also scale height slightly
    const effectiveSpacingHeight = this.defaultSpacingHeight;

    const gridCellsX = cols * 2 + 1;
    const gridCellsY = rows * 2 + 1;

    const grid = this.createGrid(gridCellsX, gridCellsY, tableCellWidth, tableCellHeight, effectiveSpacingWidth, effectiveSpacingHeight);
    
    this.placeTablesInCells(tables, tableWidths, tableHeights, grid);
    this.cleanupEmptyTableCells(grid);
    this.calculateCheckpointPositions(grid);
    this.buildGridGraph(grid);

    const positions = new Map<string, TablePosition>();
    for (const table of tables) {
      const pos = grid.tablePositions.get(table.name)!;
      positions.set(table.name, {
        x: pos.x,
        y: pos.y,
        gridCol: pos.cellX,
        gridRow: pos.cellY,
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
      spacingWidth: this.defaultSpacingWidth,
      spacingHeight: this.defaultSpacingHeight,
      totalWidth: 0,
      totalHeight: 0,
    };
  }

  private createGrid(
    cellsX: number, 
    cellsY: number, 
    tableCellWidth: number, 
    tableCellHeight: number,
    spacingWidth: number,
    spacingHeight: number
  ): Grid {
    const cells: Cell[][] = [];
    const checkpoints: Checkpoint[] = [];

    let currentY = 0;
    for (let gy = 0; gy < cellsY; gy++) {
      const row: Cell[] = [];
      const isSpacingRow = gy % 2 === 0;
      const cellHeight = isSpacingRow ? spacingHeight : tableCellHeight;
      
      let currentX = 0;
      for (let gx = 0; gx < cellsX; gx++) {
        const isSpacingCol = gx % 2 === 0;
        const cellWidth = isSpacingCol ? spacingWidth : tableCellWidth;
        
        const isTableCell = gx % 2 === 1 && gy % 2 === 1;
        const cell: Cell = {
          x: currentX,
          y: currentY,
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
            width: cellWidth,
            height: cellHeight,
            gridX: gx,
            gridY: gy,
            neighbors: [],
          };
          checkpoints.push(checkpoint);
          cell.type = CellType.CHECKPOINT;
        }
        currentX += cellWidth;
      }
      cells.push(row);
      currentY += cellHeight;
    }

    const totalWidth = cells[0].reduce((sum, cell) => sum + cell.width, 0);
    const totalHeight = cells.reduce((sum, row) => sum + row[0].height, 0);

    return {
      cells,
      checkpoints,
      tablePositions: new Map(),
      cellWidth: tableCellWidth,
      cellHeight: tableCellHeight,
      spacingWidth,
      spacingHeight,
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
    const cols = Math.floor(grid.cells[0].length / 2);

    for (let i = 0; i < tables.length; i++) {
      const table = tables[i];
      const tableRow = Math.floor(i / cols);
      const tablesInRow = Math.min(cols, tables.length - tableRow * cols);
      const iInRow = i % cols;

      let tableCol = iInRow;
      if (tablesInRow < cols) {
        // Distribute tables to give more space for relationship lines
        if (tablesInRow === 1) {
          tableCol = Math.floor((cols - 1) / 2);
        } else {
          tableCol = Math.round(iInRow * (cols - 1) / (tablesInRow - 1));
        }
      }

      const cellX = tableCol * 2 + 1;
      const cellY = tableRow * 2 + 1;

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

  private cleanupEmptyTableCells(grid: Grid): void {
    const usedCells = new Set<string>();
    for (const pos of grid.tablePositions.values()) {
      usedCells.add(`${pos.cellX},${pos.cellY}`);
    }

    for (let gy = 1; gy < grid.cells.length; gy += 2) {
      for (let gx = 1; gx < grid.cells[0].length; gx += 2) {
        if (!usedCells.has(`${gx},${gy}`)) {
          const cell = grid.cells[gy][gx];
          cell.type = CellType.CHECKPOINT;
          
          grid.checkpoints.push({
            x: cell.x + Math.floor(cell.width / 2),
            y: cell.y + Math.floor(cell.height / 2),
            width: cell.width,
            height: cell.height,
            gridX: gx,
            gridY: gy,
            neighbors: [],
          });
        }
      }
    }
  }

  private calculateCheckpointPositions(grid: Grid): void {
    for (const checkpoint of grid.checkpoints) {
      const cell = grid.cells[checkpoint.gridY][checkpoint.gridX];
      checkpoint.x = cell.x + Math.floor(cell.width / 2);
      checkpoint.y = cell.y + Math.floor(cell.height / 2);
      checkpoint.width = cell.width;
      checkpoint.height = cell.height;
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

  calculateTableWidth(table: Table): number {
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

  getTableHeight(table: Table): number {
    return 3 + table.columns.length + 1;
  }
}
