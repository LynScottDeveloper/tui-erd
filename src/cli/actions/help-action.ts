import { CLIOptions } from "../parser";
import { showHelp } from "../../utils/help";

export const helpAction = {
  name: "help",
  execute(opts: CLIOptions): void {
    showHelp();
  },
};
