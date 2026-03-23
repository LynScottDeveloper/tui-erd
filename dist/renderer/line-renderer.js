"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LineRenderer = void 0;
class LineRenderer {
    gridMeta;
    charGrid;
    tableBounds;
    tableData;
    occupiedSegments;
    constructor(gridMeta, charGrid, tableBounds, tableData) {
        this.gridMeta = gridMeta;
        this.charGrid = charGrid;
        this.tableBounds = tableBounds;
        this.tableData = tableData;
        this.occupiedSegments = new Set();
    }
    place(x, y, ch, overwrite = false) {
        if (y < 0 || y >= this.charGrid.length || x < 0 || x >= this.charGrid[0].length) {
            return;
        }
        if (this.tableBounds.has(`${x},${y}`)) {
            return;
        }
        const current = this.charGrid[y][x];
        const getPriority = (c) => {
            if (c === ' ')
                return 0;
            if (c === '-' || c === '|')
                return 1;
            if (c === '+')
                return 2;
            if (c === '*' || c === '>' || c === '<')
                return 3;
            return 4;
        };
        if (overwrite || getPriority(ch) >= getPriority(current)) {
            this.charGrid[y][x] = ch;
        }
    }
    markOccupied(x, y) {
        this.occupiedSegments.add(`${x},${y}`);
    }
    getSpacingColumnCenterX(x1, side1, x2, side2) {
        const spacingWidth = this.gridMeta?.spacing?.width || 8;
        if (side1 === side2) {
            if (side1 === 'left') {
                return Math.min(x1, x2) - Math.floor(spacingWidth / 2);
            }
            else {
                return Math.max(x1, x2) + Math.floor(spacingWidth / 2);
            }
        }
        const minX = Math.min(x1, x2);
        const maxX = Math.max(x1, x2);
        return minX + Math.floor((maxX - minX) / 2);
    }
    getRelationshipType(sourceTd, targetTd, fk) {
        const sourceHasMultipleFK = sourceTd.table.foreignKeys.length > 1;
        const targetHasMultipleRefs = this.tableData.filter(t => t.table.foreignKeys.some(f => f.references.table === targetTd.table.name)).length > 1;
        if (sourceHasMultipleFK && targetHasMultipleRefs) {
            return 'many-to-many';
        }
        else if (sourceHasMultipleFK) {
            return 'many-to-one';
        }
        else {
            return 'one-to-many';
        }
    }
    drawLine(origin, target, label, direction, sourceTd, targetTd, fk) {
        const originX = origin.x;
        const originY = origin.y;
        const originSide = origin.side || 'right';
        const targetX = target.x;
        const targetY = target.y;
        const targetSide = target.side || 'right';
        const sameRow = this.areInSameRow(sourceTd, targetTd);
        const sameY = originY === targetY;
        const relType = this.getRelationshipType(sourceTd, targetTd, fk);
        if (sameRow && sameY) {
            this.drawHorizontalConnector(originX, originSide, targetX, targetSide, originY, sourceTd, targetTd, fk, relType);
        }
        else {
            this.drawLShapedConnector(originX, originSide, targetX, targetSide, originY, targetY, sourceTd, targetTd, fk, relType);
        }
        this.drawLabel(originX, targetX, originY, targetY, label);
    }
    areInSameRow(sourceTd, targetTd) {
        const sourceRow = Math.floor(this.tableData.indexOf(sourceTd) / (this.gridMeta?.numTables?.cols || 2));
        const targetRow = Math.floor(this.tableData.indexOf(targetTd) / (this.gridMeta?.numTables?.cols || 2));
        return sourceRow === targetRow;
    }
    drawHorizontalConnector(originX, originSide, targetX, targetSide, y, sourceTd, targetTd, fk, relType) {
        const minX = Math.min(originX, targetX);
        const maxX = Math.max(originX, targetX);
        for (let x = minX; x <= maxX; x++) {
            this.place(x, y, '-', true);
            this.markOccupied(x, y);
        }
        const sourceMarkerX = originSide === 'left' ? originX - 1 : originX + 1;
        const targetMarkerX = targetSide === 'left' ? targetX - 1 : targetX + 1;
        if (relType === 'many-to-many') {
            this.place(sourceMarkerX, y, '*', true);
            this.place(targetMarkerX, y, '*', true);
        }
        else {
            this.place(sourceMarkerX, y, '*', true);
            this.place(targetMarkerX, y, targetSide === 'left' ? '>' : '<', true);
        }
    }
    drawLShapedConnector(originX, originSide, targetX, targetSide, originY, targetY, sourceTd, targetTd, fk, relType) {
        const spacingCenterX = this.getSpacingColumnCenterX(originX, originSide, targetX, targetSide);
        const minY = Math.min(originY, targetY);
        const maxY = Math.max(originY, targetY);
        const verticalX = this.findAvailableVerticalX(spacingCenterX, minY, maxY, originX, originY, targetX, targetY);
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
        }
        else {
            this.place(sourceMarkerX, originY, '*', true);
            this.place(targetMarkerX, targetY, targetSide === 'left' ? '>' : '<', true);
        }
    }
    findAvailableVerticalX(preferredX, minY, maxY, originX, originY, targetX, targetY) {
        const candidates = [];
        for (let offset = 0; offset < 40; offset++) {
            candidates.push(preferredX + offset);
            if (offset > 0)
                candidates.push(preferredX - offset);
        }
        let bestX = preferredX;
        let bestLineConflicts = Infinity;
        let foundTableFreeX = false;
        for (const x of candidates) {
            let tableConflict = false;
            let lineConflicts = 0;
            for (let y = minY; y <= maxY; y++) {
                if (this.tableBounds.has(`${x},${y}`)) {
                    tableConflict = true;
                    break;
                }
                if (this.occupiedSegments.has(`${x},${y}`)) {
                    lineConflicts++;
                }
            }
            if (tableConflict)
                continue;
            const minOX = Math.min(originX, x);
            const maxOX = Math.max(originX, x);
            for (let hx = minOX; hx <= maxOX; hx++) {
                if (hx === originX)
                    continue;
                if (this.tableBounds.has(`${hx},${originY}`)) {
                    tableConflict = true;
                    break;
                }
            }
            if (tableConflict)
                continue;
            const minTX = Math.min(targetX, x);
            const maxTX = Math.max(targetX, x);
            for (let hx = minTX; hx <= maxTX; hx++) {
                if (hx === targetX)
                    continue;
                if (this.tableBounds.has(`${hx},${targetY}`)) {
                    tableConflict = true;
                    break;
                }
            }
            if (tableConflict)
                continue;
            if (lineConflicts === 0)
                return x;
            if (!foundTableFreeX || lineConflicts < bestLineConflicts) {
                bestLineConflicts = lineConflicts;
                bestX = x;
                foundTableFreeX = true;
            }
        }
        return bestX;
    }
    drawLabel(originX, targetX, originY, targetY, label) {
        if (!label)
            return;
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
exports.LineRenderer = LineRenderer;
//# sourceMappingURL=line-renderer.js.map