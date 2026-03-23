import { Table, TablePosition, GridMeta, RenderOptions } from '../types';
export declare class ERDRenderer {
    private colorEnabled;
    private statsEnabled;
    private tableRenderer;
    constructor(options?: RenderOptions);
    render(tables: Table[], positions: Map<string, TablePosition>, gridMeta: GridMeta | null, options?: RenderOptions): string;
    private formatOutput;
    private applyColors;
    private calculateStats;
    private formatStats;
}
//# sourceMappingURL=erd-renderer.d.ts.map