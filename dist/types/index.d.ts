export interface ForeignKeyReference {
    table: string;
    column: string;
}
export interface Column {
    name: string;
    type: string;
}
export interface ForeignKey {
    column: string;
    references: ForeignKeyReference;
}
export declare class Table implements TableInterface {
    name: string;
    columns: Column[];
    primaryKey: string | null;
    foreignKeys: ForeignKey[];
    constructor(name: string, columns?: Column[], primaryKey?: string | null, foreignKeys?: ForeignKey[]);
    getColumn(name: string): Column | undefined;
    getForeignKeyForColumn(columnName: string): ForeignKey | undefined;
    getReferencedTable(): string[];
    getReferencedBy(): string[];
}
export interface TableInterface {
    name: string;
    columns: Column[];
    primaryKey: string | null;
    foreignKeys: ForeignKey[];
    getColumn(name: string): Column | undefined;
    getForeignKeyForColumn(columnName: string): ForeignKey | undefined;
    getReferencedTable(): string[];
    getReferencedBy(): string[];
}
export interface IR {
    tables: Table[];
}
export interface TablePosition {
    x: number;
    y: number;
    gridCol: number;
    gridRow: number;
    width: number;
    height: number;
}
export interface GridMeta {
    numTables: {
        cols: number;
        rows: number;
    };
    tableCell: {
        width: number;
        height: number;
    };
    spacing: {
        width: number;
        height: number;
    };
    maxWidth: number;
}
export interface RenderOptions {
    color?: boolean;
    stats?: boolean;
    theme?: string;
    dbType?: string;
}
export interface Config {
    maxWidth: number;
    color: boolean;
    stats: boolean;
    theme: 'dark' | 'light';
    layout: string;
}
export interface CLIOptions {
    file: string;
    type: string;
    color?: boolean | undefined;
    stats?: boolean | undefined;
    theme?: string;
    maxWidth?: string;
    layout?: string;
}
export interface TableData {
    table: Table;
    pos: TablePosition;
    width: number;
    height: number;
    lines: string[];
    renderedWidth: number;
    pkPositions: number[];
    fkPositions: number[];
}
export interface LayoutOptions {
    maxWidth?: number;
    spacingWidth?: number;
    spacingHeight?: number;
}
//# sourceMappingURL=index.d.ts.map