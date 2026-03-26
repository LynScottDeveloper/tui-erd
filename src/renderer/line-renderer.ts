import { Table, TablePosition, TableData, Grid, Checkpoint } from "../types";
import { findPathBFS } from "../utils/pathfinding";

interface ConnectionPoint {
  x: number;
  y: number;
  side: string;
}

/**
 * Renders relationship lines between tables using pathfinding through grid checkpoints.
 * Uses breadth-first search to find optimal routes that minimize turns and avoid table cells.
 * Handles collisions at shared checkpoints by applying offsets and tracks relationship IDs
 * for color-coded visualization.
 *
 * Constructor Parameters:
 * @param charGrid 2D character grid where lines will be drawn
 * @param tableBounds Set of coordinates that belong to table boxes (no-draw zones)
 * @param tableData Array of rendered table metadata for connection points
 * @param grid Optional grid structure for checkpoint-based pathfinding
 */
export class LineRenderer {
  private charGrid: string[][];
  private tableBounds: Set<string>;
  private tableData: TableData[];
  private occupiedSegments: Set<string>;
  private grid: Grid | null;
  private segmentOccupancy: Map<string, number>;
  private checkpointOccupancy: Map<string, number>;
  private currentRelId: number;
  private relationshipMap: Map<string, number>;

  constructor(
    charGrid: string[][],
    tableBounds: Set<string>,
    tableData: TableData[],
    grid?: Grid,
  ) {
    this.charGrid = charGrid;
    this.tableBounds = tableBounds;
    this.tableData = tableData;
    this.occupiedSegments = new Set();
    this.grid = grid || null;
    this.segmentOccupancy = new Map();
    this.checkpointOccupancy = new Map();
    this.currentRelId = 0;
    this.relationshipMap = new Map();
  }

  private place(x: number, y: number, ch: string, overwrite = false): void {
    if (
      y < 0 ||
      y >= this.charGrid.length ||
      x < 0 ||
      x >= this.charGrid[0].length
    ) {
      return;
    }
    if (this.tableBounds.has(`${x},${y}`)) {
      return;
    }

    const current = this.charGrid[y][x];
    const getPriority = (c: string): number => {
      if (c === " ") return 0;
      if (c === "-" || c === "|") return 1;
      if (c === "+") return 2;
      if (c === "*" || c === ">" || c === "<") return 3;
      return 4;
    };

    if (overwrite || getPriority(ch) >= getPriority(current)) {
      this.charGrid[y][x] = ch;
      if (
        ch === "-" ||
        ch === "|" ||
        ch === "+" ||
        ch === "*" ||
        ch === ">" ||
        ch === "<"
      ) {
        this.markOccupied(x, y);
        this.relationshipMap.set(`${x},${y}`, this.currentRelId);
      }
    }
  }

  private markOccupied(x: number, y: number): void {
    this.occupiedSegments.add(`${x},${y}`);
  }

  private getCheckpointAt(gridX: number, gridY: number): Checkpoint | null {
    if (!this.grid) return null;
    if (
      gridX < 0 ||
      gridY < 0 ||
      gridX >= this.grid.cells[0].length ||
      gridY >= this.grid.cells.length
    ) {
      return null;
    }
    return (
      this.grid.checkpoints.find(
        (cp) => cp.gridX === gridX && cp.gridY === gridY,
      ) || null
    );
  }

  private getCheckpointForTableEdge(
    tableName: string,
    side: "left" | "right" | "top" | "bottom",
  ): Checkpoint | null {
    if (!this.grid) return null;

    const tablePos = this.grid.tablePositions.get(tableName);
    if (!tablePos) return null;

    let cellX = tablePos.cellX;
    let cellY = tablePos.cellY;

    switch (side) {
      case "right":
        cellX = cellX + 1;
        break;
      case "left":
        cellX = cellX - 1;
        break;
      case "bottom":
        cellY = cellY + 1;
        break;
      case "top":
        cellY = cellY - 1;
        break;
    }

    if (
      cellX < 0 ||
      cellY < 0 ||
      cellX >= this.grid.cells[0].length ||
      cellY >= this.grid.cells.length
    ) {
      return null;
    }

    return this.getCheckpointAt(cellX, cellY);
  }

  /**
   * Renders a relationship line between two tables using the calculated path.
   * Uses multi-point routing with occupancy tracking to avoid line collisions
   * at shared checkpoints. Draws connection markers (*, <, >) and junction points (+).
   *
   * @param path Array of checkpoints representing the optimal routing path
   * @param origin Connection point on the source table
   * @param target Connection point on the target table
   * @param relType Type of relationship (one-to-many, many-to-one, many-to-many)
   */
  private drawPath(
    path: Checkpoint[],
    origin: ConnectionPoint,
    target: ConnectionPoint,
    relType: string,
  ): void {
    if (path.length < 1) return;

    const startCp = path[0];
    const endCp = path[path.length - 1];

    // Track offsets for each point in the path to draw consistent segments
    const pathOffsets = path.map((cp, i) => {
      const key = `${cp.gridX},${cp.gridY}`;
      const count = this.checkpointOccupancy.get(key) || 0;
      this.checkpointOccupancy.set(key, count + 1);

      // Calculate offset based on occupancy (alternating sides)
      // Max offset limited by checkpoint dimensions (minus padding)
      const maxHOffset = Math.floor(cp.width / 4);
      const maxVOffset = Math.floor(cp.height / 4);

      const hOffset =
        count === 0
          ? 0
          : (count % 2 === 1 ? 1 : -1) *
            Math.min(Math.ceil(count / 2), maxHOffset);
      const vOffset =
        count === 0
          ? 0
          : (count % 2 === 1 ? 1 : -1) *
            Math.min(Math.ceil(count / 2), maxVOffset);

      return { x: cp.x + hOffset, y: cp.y + vOffset };
    });

    const startPoint = pathOffsets[0];
    const endPoint = pathOffsets[pathOffsets.length - 1];

    // Connect origin to first checkpoint offset point
    this.drawHorizontalSegment(origin.x, startPoint.x, origin.y);
    this.drawVerticalSegment(origin.y, startPoint.y, startPoint.x);
    this.place(startPoint.x, startPoint.y, "+", true);

    for (let i = 0; i < pathOffsets.length - 1; i++) {
      const p1 = pathOffsets[i];
      const p2 = pathOffsets[i + 1];

      // Since checkpoints are in a grid, segments are always H or V
      if (Math.abs(p1.y - p2.y) < Math.abs(p1.x - p2.x)) {
        // Horizontal segment
        this.drawHorizontalSegment(p1.x, p2.x, p1.y);
        // If there's a Y difference, we need an L-step (should be small due to offsets)
        if (p1.y !== p2.y) {
          this.drawVerticalSegment(p1.y, p2.y, p2.x);
          this.place(p2.x, p1.y, "+", true);
        }
      } else {
        // Vertical segment
        this.drawVerticalSegment(p1.y, p2.y, p1.x);
        // If there's an X difference, we need an L-step
        if (p1.x !== p2.x) {
          this.drawHorizontalSegment(p1.x, p2.x, p2.y);
          this.place(p1.x, p2.y, "+", true);
        }
      }
      this.place(p1.x, p1.y, "+", true);
      this.place(p2.x, p2.y, "+", true);
    }

    // Connect last checkpoint offset point to target
    this.drawVerticalSegment(endPoint.y, target.y, endPoint.x);
    this.drawHorizontalSegment(endPoint.x, target.x, target.y);
    this.place(endPoint.x, endPoint.y, "+", true);

    // Markers
    const sourceMarkerX = origin.side === "left" ? origin.x - 1 : origin.x + 1;
    const targetMarkerX = target.side === "left" ? target.x - 1 : target.x + 1;

    if (relType === "many-to-many") {
      this.place(sourceMarkerX, origin.y, "*", true);
      this.place(targetMarkerX, target.y, "*", true);
    } else {
      this.place(sourceMarkerX, origin.y, "*", true);
      this.place(
        targetMarkerX,
        target.y,
        target.side === "left" ? ">" : "<",
        true,
      );
    }
  }

  private drawHorizontalSegment(x1: number, x2: number, y: number): void {
    const minX = Math.min(x1, x2);
    const maxX = Math.max(x1, x2);
    for (let x = minX; x <= maxX; x++) {
      if (!this.tableBounds.has(`${x},${y}`)) {
        this.place(x, y, "-", true);
      }
    }
  }

  private drawVerticalSegment(y1: number, y2: number, x: number): void {
    const minY = Math.min(y1, y2);
    const maxY = Math.max(y1, y2);
    for (let y = minY; y <= maxY; y++) {
      if (!this.tableBounds.has(`${x},${y}`)) {
        this.place(x, y, "|", true);
      }
    }
  }

  private getRelationshipType(
    sourceTd: TableData,
    targetTd: TableData,
    fk: unknown,
  ): string {
    const sourceHasMultipleFK = sourceTd.table.foreignKeys.length > 1;
    const targetHasMultipleRefs =
      this.tableData.filter((t) =>
        t.table.foreignKeys.some(
          (f) => f.references.table === targetTd.table.name,
        ),
      ).length > 1;

    if (sourceHasMultipleFK && targetHasMultipleRefs) {
      return "many-to-many";
    } else if (sourceHasMultipleFK) {
      return "many-to-one";
    } else {
      return "one-to-many";
    }
  }

  /**
   * Draws a relationship line between two tables.
   * Uses breadth-first search pathfinding to find optimal routes through grid checkpoints,
   * avoiding table cells. Falls back to simple direct connection if grid-based pathfinding fails.
   * Renders line with appropriate cardinality markers based on foreign key relationship type.
   *
   * @param origin Connection point where line starts (on source table)
   * @param target Connection point where line ends (on target table)
   * @param label Optional label to place near the line
   * @param _direction Routing direction hint (currently unused)
   * @param sourceTd Metadata of the source table
   * @param targetTd Metadata of the target table
   * @param fk Foreign key constraint information
   */
  drawLine(
    origin: ConnectionPoint,
    target: ConnectionPoint,
    label: string,
    _direction: string,
    sourceTd: TableData,
    targetTd: TableData,
    fk: unknown,
  ): void {
    this.currentRelId++;
    const originSide = origin.side || "right";
    const targetSide = target.side || "right";

    const relType = this.getRelationshipType(sourceTd, targetTd, fk);

    if (this.grid) {
      const sourceCheckpoint = this.getCheckpointForTableEdge(
        sourceTd.table.name,
        originSide === "left" ? "left" : "right",
      );
      const targetCheckpoint = this.getCheckpointForTableEdge(
        targetTd.table.name,
        targetSide === "left" ? "left" : "right",
      );

      if (sourceCheckpoint && targetCheckpoint) {
        const path = findPathBFS(sourceCheckpoint, targetCheckpoint);
        if (path.length > 0) {
          this.drawPath(path, origin, target, relType);
          this.drawLabel(origin, target, label);
          return;
        }
      }
    }

    // Fallback: Simple direct connection if grid/pathfinding fails
    this.drawHorizontalSegment(origin.x, target.x, origin.y);
    this.drawVerticalSegment(origin.y, target.y, target.x);
    this.place(target.x, origin.y, "+", true);

    const sourceMarkerX = originSide === "left" ? origin.x - 1 : origin.x + 1;
    const targetMarkerX = targetSide === "left" ? target.x - 1 : target.x + 1;
    this.place(sourceMarkerX, origin.y, "*", true);
    if (relType === "many-to-many") {
      this.place(targetMarkerX, target.y, "*", true);
    } else {
      this.place(
        targetMarkerX,
        target.y,
        targetSide === "left" ? ">" : "<",
        true,
      );
    }

    this.drawLabel(origin, target, label);
  }

  getRelationshipMap(): Map<string, number> {
    return this.relationshipMap;
  }

  private drawLabel(
    origin: ConnectionPoint,
    target: ConnectionPoint,
    label: string,
  ): void {
    if (!label) return;

    const midY = Math.floor((origin.y + target.y) / 2);
    const midX = Math.floor((origin.x + target.x) / 2);

    // Try multiple horizontal offsets and vertical positions
    const searchRows = [
      midY,
      midY + 1,
      midY - 1,
      midY + 2,
      midY - 2,
      midY + 3,
      midY - 3,
      midY + 4,
      midY - 4,
      midY + 5,
      midY - 5,
    ];
    const xOffsets = [0, 5, -5, 10, -10, 15, -15];

    let bestX = midX - Math.floor(label.length / 2);
    let bestY = -1;

    for (const offsetX of xOffsets) {
      const labelX = midX + offsetX - Math.floor(label.length / 2);

      for (const y of searchRows) {
        if (y < 0 || y >= this.charGrid.length) continue;

        let rowClear = true;
        for (let i = 0; i < label.length; i++) {
          const x = labelX + i;
          if (x < 0 || x >= this.charGrid[0].length) {
            rowClear = false;
            break;
          }
          const currentChar = this.charGrid[y][x];
          if (currentChar !== " " || this.occupiedSegments.has(`${x},${y}`)) {
            rowClear = false;
            break;
          }
        }

        if (rowClear) {
          bestX = labelX;
          bestY = y;
          break;
        }
      }
      if (bestY !== -1) break;
    }

    if (bestY === -1) {
      bestY = midY + 1;
      bestX = midX - Math.floor(label.length / 2);
    }

    for (let i = 0; i < label.length; i++) {
      const x = bestX + i;
      if (x >= 0 && x < this.charGrid[0].length) {
        // ONLY place the label character if the spot is currently empty
        // This prevents overwriting lines or corners
        if (this.charGrid[bestY][x] === " ") {
          this.place(x, bestY, label[i], false);
        }
      }
    }
  }
}
