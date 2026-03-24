import { Table, TablePosition, GridMeta, TableData, Grid, Checkpoint } from '../types';

interface ConnectionPoint {
  x: number;
  y: number;
  side: string;
}

export class LineRenderer {
  private gridMeta: GridMeta | null;
  private charGrid: string[][];
  private tableBounds: Set<string>;
  private tableData: TableData[];
  private occupiedSegments: Set<string>;
  private grid: Grid | null;

  constructor(
    gridMeta: GridMeta | null,
    charGrid: string[][],
    tableBounds: Set<string>,
    tableData: TableData[],
    grid?: Grid
  ) {
    this.gridMeta = gridMeta;
    this.charGrid = charGrid;
    this.tableBounds = tableBounds;
    this.tableData = tableData;
    this.occupiedSegments = new Set();
    this.grid = grid || null;
  }

  private place(x: number, y: number, ch: string, overwrite = false): void {
    if (y < 0 || y >= this.charGrid.length || x < 0 || x >= this.charGrid[0].length) {
      return;
    }
    if (this.tableBounds.has(`${x},${y}`)) {
      return;
    }

    const current = this.charGrid[y][x];
    const getPriority = (c: string): number => {
      if (c === ' ') return 0;
      if (c === '-' || c === '|') return 1;
      if (c === '+') return 2;
      if (c === '*' || c === '>' || c === '<') return 3;
      return 4;
    };

    if (overwrite || getPriority(ch) >= getPriority(current)) {
      this.charGrid[y][x] = ch;
    }
  }

  private markOccupied(x: number, y: number): void {
    this.occupiedSegments.add(`${x},${y}`);
  }

  private getCheckpointAt(gridX: number, gridY: number): Checkpoint | null {
    if (!this.grid) return null;
    if (gridX < 0 || gridY < 0 || gridX >= this.grid.cells[0].length || gridY >= this.grid.cells.length) {
      return null;
    }
    return this.grid.checkpoints.find(cp => cp.gridX === gridX && cp.gridY === gridY) || null;
  }

  private getCheckpointForTableEdge(tableName: string, side: 'left' | 'right' | 'top' | 'bottom'): Checkpoint | null {
    if (!this.grid) return null;
    
    const tablePos = this.grid.tablePositions.get(tableName);
    if (!tablePos) return null;

    let cellX = tablePos.cellX;
    let cellY = tablePos.cellY;

    switch (side) {
      case 'right':
        cellX = cellX + 1;
        break;
      case 'left':
        cellX = cellX - 1;
        break;
      case 'bottom':
        cellY = cellY + 1;
        break;
      case 'top':
        cellY = cellY - 1;
        break;
    }

    if (cellX < 0 || cellY < 0 || cellX >= this.grid.cells[0].length || cellY >= this.grid.cells.length) {
      return null;
    }

    return this.getCheckpointAt(cellX, cellY);
  }

  private findPathBFS(start: Checkpoint, end: Checkpoint): Checkpoint[] {
    if (!this.grid) return [];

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

  private drawPath(path: Checkpoint[], originSide: string, targetSide: string, relType: string): void {
    if (path.length < 2) return;

    const startCp = path[0];
    const endCp = path[path.length - 1];

    this.drawHorizontalSegment(startCp.x, originSide === 'left' ? startCp.x - 1 : startCp.x + 1, startCp.y);
    this.place(startCp.x, startCp.y, '+', true);

    for (let i = 1; i < path.length - 1; i++) {
      const cp = path[i];
      this.place(cp.x, cp.y, '+', true);
      
      const prev = path[i - 1];
      const next = path[i + 1];
      
      if (prev.y === cp.y && next.y === cp.y) {
        this.drawHorizontalSegment(prev.x, next.x, cp.y);
      } else if (prev.x === cp.x && next.x === cp.x) {
        this.drawVerticalSegment(prev.y, next.y, cp.x);
      }
    }

    const lastCp = path[path.length - 2];
    const finalCp = path[path.length - 1];
    this.place(finalCp.x, finalCp.y, '+', true);
    
    if (lastCp.y === finalCp.y) {
      this.drawHorizontalSegment(lastCp.x, finalCp.x, finalCp.y);
    } else if (lastCp.x === finalCp.x) {
      this.drawVerticalSegment(lastCp.y, finalCp.y, finalCp.x);
    }

    this.drawHorizontalSegment(finalCp.x, targetSide === 'left' ? finalCp.x - 1 : finalCp.x + 1, finalCp.y);
  }

  private drawHorizontalSegment(x1: number, x2: number, y: number): void {
    const minX = Math.min(x1, x2);
    const maxX = Math.max(x1, x2);
    for (let x = minX; x <= maxX; x++) {
      if (!this.tableBounds.has(`${x},${y}`)) {
        this.place(x, y, '-', true);
        this.markOccupied(x, y);
      }
    }
  }

  private drawVerticalSegment(y1: number, y2: number, x: number): void {
    const minY = Math.min(y1, y2);
    const maxY = Math.max(y1, y2);
    for (let y = minY; y <= maxY; y++) {
      if (!this.tableBounds.has(`${x},${y}`)) {
        this.place(x, y, '|', true);
        this.markOccupied(x, y);
      }
    }
  }

  private getRelationshipType(sourceTd: TableData, targetTd: TableData, fk: unknown): string {
    const sourceHasMultipleFK = sourceTd.table.foreignKeys.length > 1;
    const targetHasMultipleRefs = this.tableData.filter(t =>
      t.table.foreignKeys.some(f => f.references.table === targetTd.table.name)
    ).length > 1;

    if (sourceHasMultipleFK && targetHasMultipleRefs) {
      return 'many-to-many';
    } else if (sourceHasMultipleFK) {
      return 'many-to-one';
    } else {
      return 'one-to-many';
    }
  }

  drawLine(
    origin: ConnectionPoint,
    target: ConnectionPoint,
    label: string,
    direction: string,
    sourceTd: TableData,
    targetTd: TableData,
    fk: unknown
  ): void {
    const originSide = origin.side || 'right';
    const targetSide = target.side || 'right';

    const relType = this.getRelationshipType(sourceTd, targetTd, fk);

    if (this.grid) {
      const sourceCheckpoint = this.getCheckpointForTableEdge(sourceTd.table.name, originSide === 'left' ? 'left' : 'right');
      const targetCheckpoint = this.getCheckpointForTableEdge(targetTd.table.name, targetSide === 'left' ? 'left' : 'right');

      if (sourceCheckpoint && targetCheckpoint) {
        const path = this.findPathBFS(sourceCheckpoint, targetCheckpoint);
        if (path.length > 0) {
          this.drawPath(path, originSide, targetSide, relType);
          this.drawLabel(origin.x, target.x, origin.y, target.y, label);
          return;
        }
      }
    }

    if (origin.y === target.y) {
      this.drawHorizontalConnector(origin.x, originSide, target.x, targetSide, origin.y, sourceTd, targetTd, fk, relType);
    } else {
      this.drawLShapedConnectorFallback(origin.x, originSide, target.x, targetSide, origin.y, target.y, sourceTd, targetTd, fk, relType);
    }

    this.drawLabel(origin.x, target.x, origin.y, target.y, label);
  }

  private drawHorizontalConnector(
    originX: number,
    originSide: string,
    targetX: number,
    targetSide: string,
    y: number,
    sourceTd: TableData,
    targetTd: TableData,
    fk: unknown,
    relType: string
  ): void {
    const minX = Math.min(originX, targetX);
    const maxX = Math.max(originX, targetX);

    let hasTableConflict = false;
    for (let x = minX; x <= maxX; x++) {
      if (this.tableBounds.has(`${x},${y}`)) {
        hasTableConflict = true;
        break;
      }
    }

    if (hasTableConflict) {
      this.drawLShapedConnectorFallback(originX, originSide, targetX, targetSide, y, y, sourceTd, targetTd, fk, relType);
      return;
    }

    for (let x = minX; x <= maxX; x++) {
      this.place(x, y, '-', true);
      this.markOccupied(x, y);
    }

    const sourceMarkerX = originSide === 'left' ? originX - 1 : originX + 1;
    const targetMarkerX = targetSide === 'left' ? targetX - 1 : targetX + 1;

    if (relType === 'many-to-many') {
      this.place(sourceMarkerX, y, '*', true);
      this.place(targetMarkerX, y, '*', true);
    } else {
      this.place(sourceMarkerX, y, '*', true);
      this.place(targetMarkerX, y, targetSide === 'left' ? '>' : '<', true);
    }
  }

  public findAvailableVerticalX(preferredX: number, minY: number, maxY: number): number {
    let verticalX = preferredX;
    for (let offset = 0; offset < 50; offset++) {
      let valid = true;
      let hasOccupied = false;
      for (let y = minY; y <= maxY; y++) {
        if (this.tableBounds.has(`${verticalX},${y}`)) {
          valid = false;
          break;
        }
        if (this.occupiedSegments.has(`${verticalX},${y}`)) {
          hasOccupied = true;
        }
      }
      if (valid && !hasOccupied) return verticalX;
      if (valid) {
        for (let x = verticalX + 1; x < verticalX + 50; x++) {
          let xValid = true;
          let xHasOccupied = false;
          for (let y = minY; y <= maxY; y++) {
            if (this.tableBounds.has(`${x},${y}`)) {
              xValid = false;
              break;
            }
            if (this.occupiedSegments.has(`${x},${y}`)) {
              xHasOccupied = true;
            }
          }
          if (xValid && !xHasOccupied) return x;
        }
        return verticalX;
      }
      verticalX++;
    }
    return verticalX;
  }

  private drawLShapedConnectorFallback(
    originX: number,
    originSide: string,
    targetX: number,
    targetSide: string,
    originY: number,
    targetY: number,
    sourceTd: TableData,
    targetTd: TableData,
    fk: unknown,
    relType: string
  ): void {
    const minY = Math.min(originY, targetY);
    const maxY = Math.max(originY, targetY);

    let verticalX = Math.floor((originX + targetX) / 2);
    for (let offset = 0; offset < 50; offset++) {
      let valid = true;
      for (let y = minY; y <= maxY; y++) {
        if (this.tableBounds.has(`${verticalX},${y}`)) {
          valid = false;
          break;
        }
      }
      if (valid) break;
      verticalX++;
      if (verticalX > Math.max(originX, targetX)) {
        verticalX = Math.min(originX, targetX) - 1;
      }
    }

    const minX = Math.min(originX, verticalX);
    const maxX = Math.max(originX, verticalX);
    for (let x = minX; x <= maxX; x++) {
      this.place(x, originY, '-', true);
      this.markOccupied(x, originY);
    }

    for (let y = minY; y <= maxY; y++) {
      this.place(verticalX, y, '|', true);
      this.markOccupied(verticalX, y);
    }

    const targetMinX = Math.min(targetX, verticalX);
    const targetMaxX = Math.max(targetX, verticalX);
    for (let x = targetMinX; x <= targetMaxX; x++) {
      this.place(x, targetY, '-', true);
      this.markOccupied(x, targetY);
    }

    this.place(verticalX, originY, '+', true);
    this.place(verticalX, targetY, '+', true);

    const sourceMarkerX = originSide === 'left' ? originX - 1 : originX + 1;
    const targetMarkerX = targetSide === 'left' ? targetX - 1 : targetX + 1;

    if (relType === 'many-to-many') {
      this.place(sourceMarkerX, originY, '*', true);
      this.place(targetMarkerX, targetY, '*', true);
    } else {
      this.place(sourceMarkerX, originY, '*', true);
      this.place(targetMarkerX, targetY, targetSide === 'left' ? '>' : '<', true);
    }
  }

  private drawLabel(originX: number, targetX: number, originY: number, targetY: number, label: string): void {
    if (!label) return;

    const startX = Math.min(originX, targetX);
    const endX = Math.max(originX, targetX);
    const labelY = Math.max(originY, targetY) + 1;

    const labelX = Math.floor((startX + endX) / 2) - Math.floor(label.length / 2);
    for (let i = 0; i < label.length; i++) {
      const x = labelX + i;
      if (x >= 0 && x < this.charGrid[0].length) {
        this.place(x, labelY, label[i], false);
      }
    }
  }
}