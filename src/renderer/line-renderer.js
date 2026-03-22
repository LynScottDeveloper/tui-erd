class LineRenderer {
  constructor(gridMeta, charGrid, tableBounds, tableData) {
    this.gridMeta = gridMeta;
    this.charGrid = charGrid;
    this.tableBounds = tableBounds;
    this.tableData = tableData;
  }

  place(x, y, ch, overwrite = false) {
    if (y < 0 || y >= this.charGrid.length || x < 0 || x >= this.charGrid[0].length) {
      return;
    }
    if (this.tableBounds.has(`${x},${y}`)) {
      return;
    }
    if (this.charGrid[y][x] === ' ' || overwrite) {
      this.charGrid[y][x] = ch;
    }
  }

  getSpacingColumnCenterX(leftEdge, rightEdge) {
    const spacingWidth = this.gridMeta?.spacing?.width || 8;
    const spacingStart = Math.max(leftEdge, rightEdge);
    const spacingEnd = Math.min(leftEdge, rightEdge);
    return spacingStart + Math.floor((spacingEnd - spacingStart) / 2);
  }

  getSpacingRowCenterY(topEdge, bottomEdge) {
    const spacingHeight = this.gridMeta?.spacing?.height || 3;
    const spacingStart = Math.min(topEdge, bottomEdge);
    const spacingEnd = Math.max(topEdge, bottomEdge);
    return spacingStart + Math.floor((spacingEnd - spacingStart) / 2);
  }

  drawLine(origin, target, label, direction, sourceTd, targetTd) {
    const originX = origin.x;
    const originY = origin.y;
    const targetX = target.x;
    const targetY = target.y;

    const sameRow = this.areInSameRow(sourceTd, targetTd);
    const pkIsLeft = targetX < originX;

    if (sameRow) {
      this.drawHorizontalThroughSpacing(originX, targetX, originY, pkIsLeft, sourceTd, targetTd);
    } else {
      this.drawLShapedThroughSpacing(originX, targetX, originY, targetY, pkIsLeft, sourceTd, targetTd);
    }

    this.drawLabel(originX, targetX, originY, targetY, label);
  }

  areInSameRow(sourceTd, targetTd) {
    const sourceRow = Math.floor(this.tableData.indexOf(sourceTd) / (this.gridMeta?.numTables?.cols || 2));
    const targetRow = Math.floor(this.tableData.indexOf(targetTd) / (this.gridMeta?.numTables?.cols || 2));
    return sourceRow === targetRow;
  }

  drawHorizontalThroughSpacing(originX, targetX, y, pkIsLeft, sourceTd, targetTd) {
    const spacingCenterX = this.getSpacingColumnCenterX(originX, targetX);

    for (let x = Math.min(originX, targetX); x <= Math.max(originX, targetX); x++) {
      this.place(x, y, '-', true);
    }

    const arrowX = pkIsLeft ? targetX - 1 : targetX + 1;
    const arrowChar = pkIsLeft ? '<' : '>';
    this.place(arrowX, y, arrowChar, true);
  }

  drawLShapedThroughSpacing(originX, targetX, originY, targetY, pkIsLeft, sourceTd, targetTd) {
    const sourceRightEdge = originX;
    const targetRightEdge = targetX;

    const spacingCenterX = this.getSpacingColumnCenterX(sourceRightEdge, targetRightEdge);

    const minY = Math.min(originY, targetY);
    const maxY = Math.max(originY, targetY);

    if (pkIsLeft) {
      for (let x = targetRightEdge; x <= spacingCenterX; x++) {
        this.place(x, targetY, '-', true);
      }

      for (let y = minY; y <= maxY; y++) {
        this.place(spacingCenterX, y, '|', true);
      }

      for (let x = spacingCenterX; x >= sourceRightEdge; x--) {
        this.place(x, originY, '-', true);
      }

      this.place(spacingCenterX, originY, '+', true);
      this.place(spacingCenterX, targetY, '+', true);

      this.place(targetX - 1, targetY, '<', true);
    } else {
      for (let x = sourceRightEdge; x <= spacingCenterX; x++) {
        this.place(x, originY, '-', true);
      }

      for (let y = minY; y <= maxY; y++) {
        this.place(spacingCenterX, y, '|', true);
      }

      for (let x = spacingCenterX; x <= targetRightEdge; x++) {
        this.place(x, targetY, '-', true);
      }

      this.place(spacingCenterX, originY, '+', true);
      this.place(spacingCenterX, targetY, '+', true);

      this.place(targetX + 1, targetY, '>', true);
    }
  }

  drawLabel(originX, targetX, originY, targetY, label) {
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

module.exports = { LineRenderer };
