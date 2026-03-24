export interface CLIOptions {
    file: string;
    type: string;
    color?: string;
    stats?: string;
    theme?: string;
    maxWidth?: string;
    layout?: string;
    help?: boolean;
}
export declare function parseArgs(): CLIOptions;
export declare function hasHelpFlag(): boolean;
//# sourceMappingURL=parser.d.ts.map