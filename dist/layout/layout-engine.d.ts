import { Table, TablePosition, GridMeta, LayoutOptions } from '../types';
export declare class LayoutEngine {
    private maxWidth;
    private spacingWidth;
    private spacingHeight;
    constructor(options?: LayoutOptions);
    layout(tables: Table[]): {
        positions: Map<string, TablePosition>;
        gridMeta: GridMeta | null;
    };
    calculateTableWidth(table: Table): number;
    getTableHeight(table: Table): number;
    private createGridLayout;
}
//# sourceMappingURL=layout-engine.d.ts.map