import { Table, IR } from '../types';
export { Table };
export declare function createTableIR(name: string, columns: {
    name: string;
    type: string;
}[], primaryKey: string | null, foreignKeys: {
    column: string;
    references: {
        table: string;
        column: string;
    };
}[]): Table;
export declare function validateIR(ir: IR): boolean;
//# sourceMappingURL=index.d.ts.map