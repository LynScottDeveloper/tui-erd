import { CLIOptions } from "../parser";
export interface CliAction {
    name: string;
    execute(opts: CLIOptions): void;
}
export interface ActionContext {
    options: CLIOptions;
}
export declare function runActions(actions: CliAction[], options: CLIOptions): void;
//# sourceMappingURL=index.d.ts.map