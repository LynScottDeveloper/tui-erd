import { GridMeta, TableData } from '../types';
interface ConnectionPoint {
    x: number;
    y: number;
    side: string;
}
export declare class LineRenderer {
    private gridMeta;
    private charGrid;
    private tableBounds;
    private tableData;
    private occupiedSegments;
    constructor(gridMeta: GridMeta | null, charGrid: string[][], tableBounds: Set<string>, tableData: TableData[]);
    private place;
    private markOccupied;
    private getSpacingColumnCenterX;
    private getRelationshipType;
    drawLine(origin: ConnectionPoint, target: ConnectionPoint, label: string, direction: string, sourceTd: TableData, targetTd: TableData, fk: unknown): void;
    private areInSameRow;
    private drawHorizontalConnector;
    private drawLShapedConnector;
    private findAvailableVerticalX;
    private drawLabel;
}
export {};
//# sourceMappingURL=line-renderer.d.ts.map