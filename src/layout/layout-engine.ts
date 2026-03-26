import {
  Table,
  TablePosition,
  LayoutOptions,
  Grid,
  CellType,
  Cell,
  Checkpoint,
} from "../types";
import { findPathBFS } from "../utils/pathfinding";
import { DEFAULT_MAX_COLUMNS } from "../constants";
import { TableRenderer } from "../renderer/table-renderer";

/**
 * Manages the layout and grid calculations for positioning tables in the ERD.
 * Creates a flexible grid system that interleaves table cells with spacing cells
 * to allow for relationship line routing.
 *
 * Constructor Parameters:
 * @param options.maxWidth Maximum width in columns (default: 120)
 * @param options.spacingWidth Default spacing width between tables (default: 10)
 * @param options.spacingHeight Default spacing height between tables (default: 4)
 * @param options.random Whether to apply random layout optimization (default: true)
 * @param options.layout Layout type: 'spaced', 'compact', or 'detail' (default: 'spaced')
 */
export class LayoutEngine {
  private maxWidth: number;
  private defaultSpacingWidth: number;
  private defaultSpacingHeight: number;
  private random: boolean;
  private layoutType: "spaced" | "compact" | "detail";

  constructor(options: LayoutOptions = {}) {
    this.maxWidth = options.maxWidth || 120;
    this.defaultSpacingWidth = options.spacingWidth || 10;
    this.defaultSpacingHeight = options.spacingHeight || 4;
    this.random = options.random !== false;
    this.layoutType = options.layout || "spaced";
  }

  layout(tables: Table[]): {
    positions: Map<string, TablePosition>;
    grid: Grid;
  } {
    if (!tables || tables.length === 0) {
      return { positions: new Map(), grid: this.createEmptyGrid() };
    }

    if (this.layoutType === "detail") {
      return this.layoutDetail(tables);
    }

    const numTables = tables.length;

    // Determine max columns based on maxWidth
    let maxCols = DEFAULT_MAX_COLUMNS;
    if (this.maxWidth > 80) {
      maxCols = Math.floor(this.maxWidth / 25);
    }

    const preferredCols =
      numTables <= 3 ? numTables : Math.ceil(Math.sqrt(numTables));
    const cols = Math.min(preferredCols, maxCols);
    const rows = Math.ceil(numTables / cols);

    const tableWidths = new Map<string, number>(
      tables.map((t) => [t.name, this.calculateTableWidth(t)]),
    );
    const tableHeights = new Map<string, number>(
      tables.map((t) => [t.name, this.getTableHeight(t)]),
    );

    // Per-column width: max table width in that column + 2 padding, minimum 7
    const colWidths: number[] = [];
    for (let c = 0; c < cols; c++) {
      let maxW = 0;
      for (let r = 0; r < rows; r++) {
        const idx = r * cols + c;
        if (idx < tables.length) {
          const w = tableWidths.get(tables[idx].name) || 10;
          maxW = Math.max(maxW, w);
        }
      }
      colWidths.push(Math.max(maxW + 2, 7));
    }

    // Per-row height: max table height in that row + 2 padding, minimum 3
    const rowHeights: number[] = [];
    for (let r = 0; r < rows; r++) {
      let maxH = 0;
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        if (idx < tables.length) {
          const h = tableHeights.get(tables[idx].name) || 5;
          maxH = Math.max(maxH, h);
        }
      }
      rowHeights.push(Math.max(maxH + 2, 3));
    }

    // Spacing dimensions with minimum clearance
    const spacingHeight = Math.max(this.defaultSpacingHeight, 1);
    let horizontalPadding = 0;
    const numSpacingCols = Math.max(0, cols - 1);
    const totalTableColWidth = colWidths.reduce((sum, w) => sum + w, 0);

    let spacingColWidths: number[];

    if (this.layoutType === "spaced") {
      // Spaced mode: first table at x=0, last table ends at maxWidth
      // Distribute remaining space proportionally to spacing columns
      const availableForSpacing = Math.max(
        0,
        this.maxWidth - totalTableColWidth,
      );
      const baseSpacing =
        numSpacingCols > 0
          ? Math.max(1, Math.floor(availableForSpacing / numSpacingCols))
          : 1;
      spacingColWidths = new Array(numSpacingCols).fill(baseSpacing);

      // Distribute remainder pixels to leftmost spacing columns
      if (numSpacingCols > 0) {
        const totalSpacing = baseSpacing * numSpacingCols;
        let remainder = availableForSpacing - totalSpacing;
        for (let i = 0; i < numSpacingCols && remainder > 0; i++) {
          spacingColWidths[i]++;
          remainder--;
        }
      }
      horizontalPadding = 0;
    } else {
      // Compact mode: 2-character left and right padding
      horizontalPadding = 2;
      const availableWidth = this.maxWidth - horizontalPadding * 2;
      const availableForSpacing = Math.max(
        0,
        availableWidth - totalTableColWidth,
      );
      const baseSpacing =
        numSpacingCols > 0
          ? Math.max(1, Math.floor(availableForSpacing / numSpacingCols))
          : 1;
      spacingColWidths = new Array(numSpacingCols).fill(baseSpacing);
    }

    const gridCellsX = cols * 2 - 1;
    const gridCellsY = rows * 2 - 1;

    const grid = this.createGridVariable(
      gridCellsX,
      gridCellsY,
      colWidths,
      rowHeights,
      spacingColWidths,
      spacingHeight,
      horizontalPadding,
    );

    this.placeTablesInCells(tables, tableWidths, tableHeights, grid, cols);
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

  private layoutDetail(tables: Table[]): {
    positions: Map<string, TablePosition>;
    grid: Grid;
  } {
    const rows = tables.length;
    const spacingHeight = Math.max(this.defaultSpacingHeight, 3);
    const tableRenderer = new TableRenderer();

    const tableWidths = new Map<string, number>(
      tables.map((t) => [t.name, tableRenderer.calculateDetailWidth(t)]),
    );
    const tableHeights = new Map<string, number>(
      tables.map((t) => [t.name, tableRenderer.calculateDetailHeight(t)]),
    );

    // Single table column width: max of all table widths + 2 padding
    const maxTableWidth = Math.max(
      ...tables.map((t) => tableWidths.get(t.name) || 10),
    );
    const tableColWidth = Math.max(maxTableWidth + 2, 7);

    // Per-row heights based on each table's height + 2 padding
    const rowHeights: number[] = tables.map((t) =>
      Math.max((tableHeights.get(t.name) || 5) + 2, 3),
    );

    // 3-column grid: [spacing][table][spacing]
    const spacingWidth = Math.max(
      1,
      Math.floor((this.maxWidth - tableColWidth) / 2),
    );
    const spacingColWidths = [spacingWidth]; // Only one spacing column between "left spacing" and "table"

    const gridCellsX = 3; // spacing | table | spacing
    const gridCellsY = rows * 2 - 1; // table rows interleaved with spacing rows

    const grid = this.createGridVariable(
      gridCellsX,
      gridCellsY,
      [tableColWidth], // single table column
      rowHeights,
      spacingColWidths,
      spacingHeight,
      0, // no horizontal padding
    );

    // Override grid columns: left-spacing, table, right-spacing
    // createGridVariable builds: col0=table(even), col1=spacing(odd), col2=table(even)
    // But we need: col0=spacing, col1=table, col2=spacing
    // So we rebuild the x positions manually
    let currentY = 0;
    for (let gy = 0; gy < grid.cells.length; gy++) {
      const rowH = grid.cells[gy][0].height;
      grid.cells[gy][0].x = 0;
      grid.cells[gy][0].width = spacingWidth;
      grid.cells[gy][0].type = CellType.CHECKPOINT;

      grid.cells[gy][1].x = spacingWidth;
      grid.cells[gy][1].width = tableColWidth;
      grid.cells[gy][1].type =
        gy % 2 === 0 ? CellType.TABLE : CellType.CHECKPOINT;

      grid.cells[gy][2].x = spacingWidth + tableColWidth;
      grid.cells[gy][2].width = spacingWidth;
      grid.cells[gy][2].type = CellType.CHECKPOINT;

      currentY += rowH;
    }

    // Clear and rebuild checkpoints based on new types
    grid.checkpoints = [];
    for (let gy = 0; gy < grid.cells.length; gy++) {
      for (let gx = 0; gx < grid.cells[gy].length; gx++) {
        const cell = grid.cells[gy][gx];
        if (cell.type === CellType.CHECKPOINT) {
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

    grid.totalWidth = spacingWidth + tableColWidth + spacingWidth;
    grid.totalHeight = grid.cells.reduce((sum, row) => sum + row[0].height, 0);

    // Place tables centered in the middle column
    for (let i = 0; i < tables.length; i++) {
      const table = tables[i];
      const cellY = i * 2; // table rows at even grid rows
      const cell = grid.cells[cellY][1]; // middle column
      const tw = tableWidths.get(table.name) || 10;
      const th = tableHeights.get(table.name) || 5;

      const offsetX = Math.max(0, Math.floor((cell.width - tw) / 2));
      const offsetY = Math.max(0, Math.floor((cell.height - th) / 2));

      grid.tablePositions.set(table.name, {
        cellX: 1,
        cellY,
        x: cell.x + offsetX,
        y: cell.y + offsetY,
      });
    }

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

  /**
   * Creates a flexible grid structure with interleaved table and spacing cells.
   * Tables are placed in even-indexed cells (gx, gy), while spacing and checkpoints
   * are placed in odd-indexed cells to allow for relationship line routing.
   *
   * @param cellsX Number of horizontal cells in the grid
   * @param cellsY Number of vertical cells in the grid
   * @param colWidths Widths for each table column
   * @param rowHeights Heights for each table row
   * @param spacingColWidths Widths for each spacing column between tables
   * @param spacingHeight Height for spacing rows between tables
   * @param horizontalPadding Padding at the very left of the grid
   * @returns A fully initialized Grid object
   */
  private createGridVariable(
    cellsX: number,
    cellsY: number,
    colWidths: number[],
    rowHeights: number[],
    spacingColWidths: number[],
    spacingHeight: number,
    horizontalPadding: number = 0,
  ): Grid {
    const cells: Cell[][] = [];
    const checkpoints: Checkpoint[] = [];

    // Build column width lookup: even indices = table cols, odd = spacing cols
    const gridColWidths: number[] = [];
    for (let gx = 0; gx < cellsX; gx++) {
      if (gx % 2 === 0) {
        gridColWidths.push(colWidths[gx / 2]);
      } else {
        gridColWidths.push(spacingColWidths[Math.floor(gx / 2)] || 1);
      }
    }

    // Build row height lookup: even indices = table rows, odd = spacing rows
    const gridRowHeights: number[] = [];
    for (let gy = 0; gy < cellsY; gy++) {
      if (gy % 2 === 0) {
        gridRowHeights.push(rowHeights[gy / 2]);
      } else {
        gridRowHeights.push(Math.max(spacingHeight, 1));
      }
    }

    let currentY = 0;
    for (let gy = 0; gy < cellsY; gy++) {
      const row: Cell[] = [];
      const cellHeight = gridRowHeights[gy];

      let currentX = horizontalPadding;
      for (let gx = 0; gx < cellsX; gx++) {
        const cellWidth = gridColWidths[gx];
        const isTableCell = gx % 2 === 0 && gy % 2 === 0;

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

    const totalWidth =
      cells[0].reduce((sum, cell) => sum + cell.width, 0) + horizontalPadding;
    const totalHeight = cells.reduce((sum, row) => sum + row[0].height, 0);

    const avgSpacing =
      spacingColWidths.length > 0
        ? Math.round(
            spacingColWidths.reduce((a, b) => a + b, 0) /
              spacingColWidths.length,
          )
        : this.defaultSpacingWidth;

    return {
      cells,
      checkpoints,
      tablePositions: new Map(),
      cellWidth: colWidths[0] || 0,
      cellHeight: rowHeights[0] || 0,
      spacingWidth: avgSpacing,
      spacingHeight,
      totalWidth,
      totalHeight,
    };
  }

  private placeTablesInCells(
    tables: Table[],
    tableWidths: Map<string, number>,
    tableHeights: Map<string, number>,
    grid: Grid,
    numCols: number,
  ): void {
    const lastCol = numCols - 1;

    for (let i = 0; i < tables.length; i++) {
      const table = tables[i];
      const tableRow = Math.floor(i / numCols);
      const tableCol = i % numCols;
      const tableWidth = tableWidths.get(table.name) || 10;
      const tableHeight = tableHeights.get(table.name) || 5;

      const cellX = tableCol * 2;
      const cellY = tableRow * 2;
      const cell = grid.cells[cellY][cellX];

      let offsetX: number;
      if (this.layoutType === "spaced" && tableCol === 0) {
        // First column: left-align (table starts at x=0)
        offsetX = 0;
      } else if (this.layoutType === "spaced" && tableCol === lastCol) {
        // Last column: right-align (table ends at cell right edge)
        offsetX = Math.max(0, cell.width - tableWidth);
      } else {
        // Center horizontally
        offsetX = Math.max(0, Math.floor((cell.width - tableWidth) / 2));
      }

      // Center vertically
      const offsetY = Math.max(0, Math.floor((cell.height - tableHeight) / 2));
      const x = cell.x + offsetX;
      const y = cell.y + offsetY;

      grid.tablePositions.set(table.name, {
        cellX,
        cellY,
        x,
        y,
      });
    }
  }

  private cleanupEmptyTableCells(grid: Grid): void {
    // Checkpoints are already created in createGrid for spacing cells
    // This function just ensures cells are properly marked
    for (let gy = 0; gy < grid.cells.length; gy++) {
      for (let gx = 0; gx < grid.cells[0].length; gx++) {
        const cell = grid.cells[gy][gx];
        if (gx % 2 === 1 || gy % 2 === 1) {
          cell.type = CellType.CHECKPOINT;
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
      const isFK = table.foreignKeys.some((fk) => fk.column === col.name);

      if (isPK) {
        colStr = "* " + col.name;
      } else if (isFK) {
        colStr = col.name + " (FK)";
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

  getBestLayout(tables: Table[]): {
    positions: Map<string, TablePosition>;
    grid: Grid;
  } {
    if (tables.length <= 1) return this.layout(tables);

    if (!this.random) {
      return this.layout(tables);
    }

    let bestResult = this.layout(tables);
    let bestCost = this.calculateLayoutCost(
      tables,
      bestResult.positions,
      bestResult.grid,
    );

    // Increase number of tests to the number of tables * 2 (min 10)
    const numTrials = Math.max(10, tables.length * 2);

    for (let i = 0; i < numTrials; i++) {
      const shuffled = this.shuffle([...tables]);
      const result = this.layout(shuffled);
      const cost = this.calculateLayoutCost(
        shuffled,
        result.positions,
        result.grid,
      );

      if (cost < bestCost) {
        bestCost = cost;
        bestResult = result;
      }
    }

    return bestResult;
  }

  /**
   * Calculates a heuristic cost for a specific table arrangement.
   * Lower costs indicate better layouts with shorter relationship lines
   * and less congestion in the spacing channels.
   *
   * Criteria:
   * 1. Distance between related tables (Manhattan distance)
   * 2. Number of "turns" or diagonal jumps required
   * 3. Congestion (too many lines sharing the same horizontal/vertical lane)
   *
   * @param tables List of tables to evaluate
   * @param positions Calculated positions for each table
   * @param _grid The grid structure used for the layout
   * @returns A numerical cost value
   */
  private calculateLayoutCost(
    tables: Table[],
    positions: Map<string, TablePosition>,
    _grid: Grid,
  ): number {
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
    rowUsage.forEach((count) => {
      if (count > 2) cost += (count - 2) * 50;
    });
    colUsage.forEach((count) => {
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
