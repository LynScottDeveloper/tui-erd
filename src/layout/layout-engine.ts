import { Table, TablePosition, LayoutOptions, Grid, CellType, Cell, Checkpoint } from '../types';
import { findPathBFS } from '../utils/pathfinding';
import { DEFAULT_MAX_COLUMNS } from '../constants';

export class LayoutEngine {
  private maxWidth: number;
  private defaultSpacingWidth: number;
  private defaultSpacingHeight: number;
  private random: boolean;
  private layoutType: 'spaced' | 'compact';

  constructor(options: LayoutOptions = {}) {
    this.maxWidth = options.maxWidth || 120;
    this.defaultSpacingWidth = options.spacingWidth || 10;
    this.defaultSpacingHeight = options.spacingHeight || 4;
    this.random = options.random !== false;
    this.layoutType = options.layout || 'spaced';
  }

  layout(tables: Table[]): { positions: Map<string, TablePosition>; grid: Grid } {
    if (!tables || tables.length === 0) {
      return { positions: new Map(), grid: this.createEmptyGrid() };
    }

    const numTables = tables.length;
    
    // Determine max columns based on maxWidth
    let maxCols = DEFAULT_MAX_COLUMNS;
    if (this.maxWidth > 80) {
      maxCols = Math.floor(this.maxWidth / 25);
    }
    
    const preferredCols = numTables <= 2 ? numTables : Math.ceil(Math.sqrt(numTables));
    const cols = Math.min(preferredCols, maxCols);
    const rows = Math.ceil(numTables / cols);

    const tableWidths = new Map<string, number>(tables.map(t => [t.name, this.calculateTableWidth(t)]));
    const tableHeights = new Map<string, number>(tables.map(t => [t.name, this.getTableHeight(t)]));

    const maxTableWidth = Math.max(...tableWidths.values());
    const maxTableHeight = Math.max(...tableHeights.values());

    const tableCellWidth = maxTableWidth + 2;
    const tableCellHeight = maxTableHeight + 2;

    // Adjust spacing based on layout mode
    const totalTableWidth = cols * tableCellWidth;
    const remainingWidth = Math.max(0, this.maxWidth - totalTableWidth);
    
    let effectiveSpacingWidth: number;
    let horizontalPadding = 0;

    if (this.layoutType === 'spaced') {
      // Spaced mode: use full width, tables span from 0 to maxWidth
      // Distribute available space evenly: remaining space / (cols + 1) gaps
      const availableForSpacing = Math.max(0, this.maxWidth - cols * tableCellWidth);
      effectiveSpacingWidth = Math.max(1, Math.floor(availableForSpacing / (cols + 1)));
      
      // In spaced mode, start grid at x=0 and adjust first table position in placeTablesInCells
      horizontalPadding = 0;
    } else {
      // Compact mode: use smaller spacing cells but keep at least 1 blank space
      const compactSpacing = Math.floor(this.defaultSpacingWidth * 0.7);
      const minSpacing = 2;
      effectiveSpacingWidth = Math.max(compactSpacing, minSpacing);
      
      // Calculate total width with compact spacing
      const totalCompactWidth = cols * tableCellWidth + (cols - 1) * effectiveSpacingWidth;
      const compactRemainingWidth = Math.max(0, this.maxWidth - totalCompactWidth);
      
      // Add horizontal padding only if there's room
      if (compactRemainingWidth > 0 && cols > 1) {
        horizontalPadding = Math.floor(compactRemainingWidth / 2);
      }
    }

    // Also scale height slightly
    const effectiveSpacingHeight = this.defaultSpacingHeight;

    const gridCellsX = cols * 2 + 1;
    const gridCellsY = rows * 2 + 1;

    const grid = this.createGrid(gridCellsX, gridCellsY, tableCellWidth, tableCellHeight, effectiveSpacingWidth, effectiveSpacingHeight, horizontalPadding);
    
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
    spacingHeight: number,
    horizontalPadding: number = 0
  ): Grid {
    const cells: Cell[][] = [];
    const checkpoints: Checkpoint[] = [];

    let currentY = 0;
    for (let gy = 0; gy < cellsY; gy++) {
      const row: Cell[] = [];
      const isSpacingRow = gy % 2 === 0;
      const cellHeight = isSpacingRow ? spacingHeight : tableCellHeight;
      
      let currentX = horizontalPadding;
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

    const totalWidth = cells[0].reduce((sum, cell) => sum + cell.width, 0) + (horizontalPadding * 2);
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
    const spacingWidth = grid.spacingWidth;
    const horizontalPadding = grid.cells[0]?.[0]?.x ?? 0;

    // Calculate row heights for y positioning
    const rows = Math.ceil(tables.length / cols);
    const rowHeights: number[] = [];
    for (let r = 0; r < rows; r++) {
      let maxHeight = 0;
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        if (idx < tables.length) {
          const h = tableHeights.get(tables[idx].name) || 5;
          maxHeight = Math.max(maxHeight, h);
        }
      }
      rowHeights.push(maxHeight + grid.spacingHeight);
    }

    // Position tables
    for (let i = 0; i < tables.length; i++) {
      const table = tables[i];
      const tableRow = Math.floor(i / cols);
      const tableCol = i % cols;
      const tableWidth = tableWidths.get(table.name) || 10;

      let x: number;
      let y = 0;
      for (let r = 0; r < tableRow; r++) {
        y += rowHeights[r];
      }

      if (this.layoutType === 'spaced') {
        // Spaced mode: first table at x=0, last table ends at x=maxWidth
        // Calculate positions manually to span full width
        const tablesInRow = Math.min(cols, tables.length - tableRow * cols);
        
        // Get widths of all tables in this row
        const rowTableWidths: number[] = [];
        for (let c = 0; c < tablesInRow; c++) {
          const idx = tableRow * cols + c;
          rowTableWidths.push(tableWidths.get(tables[idx].name) || 10);
        }
        
        // Total width of tables in this row
        const totalTableWidth = rowTableWidths.reduce((a, b) => a + b, 0);
        
        // Calculate spacing to fill from 0 to maxWidth
        // We have (tablesInRow - 1) internal gaps between tables
        // Total = widths + (tablesInRow - 1) * spacing
        // spacing = (maxWidth - totalTableWidth) / (tablesInRow - 1)
        const internalGaps = Math.max(1, tablesInRow - 1);
        const spacing = Math.floor((this.maxWidth - totalTableWidth) / internalGaps);
        
        // Position this table: first at x=0, subsequent with spacing
        if (tableCol === 0) {
          x = 0;
        } else {
          let sumPrevWidths = 0;
          for (let c = 0; c < tableCol; c++) {
            sumPrevWidths += rowTableWidths[c];
          }
          x = sumPrevWidths + ((tableCol) * spacing);
        }
      } else {
        // Compact mode: use grid cell positions (with horizontal padding if any)
        const cellX = tableCol * 2 + 1;
        const cellY = tableRow * 2 + 1;
        const cell = grid.cells[cellY][cellX];
        const offsetX = Math.floor((cell.width - tableWidth) / 2);
        x = cell.x + offsetX;
      }

      grid.tablePositions.set(table.name, { 
        cellX: tableCol * 2 + 1, 
        cellY: tableRow * 2 + 1, 
        x, 
        y 
      });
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

  getBestLayout(tables: Table[]): { positions: Map<string, TablePosition>; grid: Grid } {
    if (tables.length <= 1) return this.layout(tables);

    if (!this.random) {
      return this.layout(tables);
    }

    let bestResult = this.layout(tables);
    let bestCost = this.calculateLayoutCost(tables, bestResult.positions, bestResult.grid);

    // Increase number of tests to the number of tables * 2 (min 10)
    const numTrials = Math.max(10, tables.length * 2);

    for (let i = 0; i < numTrials; i++) {
      const shuffled = this.shuffle([...tables]);
      const result = this.layout(shuffled);
      const cost = this.calculateLayoutCost(shuffled, result.positions, result.grid);

      if (cost < bestCost) {
        bestCost = cost;
        bestResult = result;
      }
    }

    return bestResult;
  }

  private calculateLayoutCost(tables: Table[], positions: Map<string, TablePosition>, _grid: Grid): number {
    let cost = 0;
    const rowUsage = new Map<number, number>();
    const colUsage = new Map<number, number>();

    for (const table of tables) {
      const pos = positions.get(table.name);
      if (!pos) continue;

      for (const fk of table.foreignKeys) {
        const targetPos = positions.get(fk.references.table);
        if (!targetPos) continue;

        // Grid-based distance
        const dx = Math.abs(pos.gridCol - targetPos.gridCol);
        const dy = Math.abs(pos.gridRow - targetPos.gridRow);
        const distance = dx + dy;

        // Track "alleys" these lines pass through to estimate congestion
        const minX = Math.min(pos.gridCol, targetPos.gridCol);
        const maxX = Math.max(pos.gridCol, targetPos.gridCol);
        const minY = Math.min(pos.gridRow, targetPos.gridRow);
        const maxY = Math.max(pos.gridRow, targetPos.gridRow);

        for (let x = minX; x <= maxX; x++) {
          colUsage.set(x, (colUsage.get(x) || 0) + 1);
        }
        for (let y = minY; y <= maxY; y++) {
          rowUsage.set(y, (rowUsage.get(y) || 0) + 1);
        }

        // Cost increases with distance
        cost += distance * 10;

        // Big penalty for being far away on both axes (diagonals are harder to route)
        if (dx > 0 && dy > 0) {
          cost += 20;
        }

        // Heavy penalty for long-distance jumps that cross many cells
        if (distance > 3) {
          cost += 100;
        }
      }
    }

    // Apply penalties for parallel line congestion (> 2 relationships sharing same lane)
    rowUsage.forEach(count => {
      if (count > 2) cost += (count - 2) * 50;
    });
    colUsage.forEach(count => {
      if (count > 2) cost += (count - 2) * 50;
    });

    return cost;
  }

  private shuffle<T>(array: T[]): T[] {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
}
