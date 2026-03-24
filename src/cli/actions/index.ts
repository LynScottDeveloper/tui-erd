import { CLIOptions } from "../parser";

export interface CliAction {
  name: string;
  execute(opts: CLIOptions): void;
}

export interface ActionContext {
  options: CLIOptions;
}

export function runActions(actions: CliAction[], options: CLIOptions): void {
  for (const action of actions) {
    action.execute(options);
  }
}
