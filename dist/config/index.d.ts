import { Config } from '../types';
declare const DEFAULT_CONFIG: Config;
export declare function findConfigFile(): string | null;
export declare function loadConfig(cliOverrides?: Partial<Config>): Config;
export declare function validateConfig(config: Partial<Config>): Partial<Config>;
export interface ConfigSchema {
    maxWidth: {
        type: string;
        default: number;
    };
    color: {
        type: string;
        default: boolean;
    };
    theme: {
        type: string;
        enum: string[];
        default: string;
    };
    layout: {
        type: string;
        default: string;
    };
}
export declare function getConfigSchema(): ConfigSchema;
export { DEFAULT_CONFIG };
//# sourceMappingURL=index.d.ts.map