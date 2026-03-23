import { Table } from '../types';
export declare class TableRenderer {
    calculateWidth(table: Table): number;
    calculateHeight(table: Table): number;
    render(table: Table, x: number, y: number, width: number): {
        lines: string[];
        width: number;
        height: number;
        renderedWidth: number;
        pkPositions: number[];
        fkPositions: number[];
    };
    getColumnY(table: Table, colName: string, y: number): number;
}
//# sourceMappingURL=table-renderer.d.ts.map