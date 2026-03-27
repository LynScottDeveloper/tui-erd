import { Command } from "commander";
import { APP_NAME, APP_VERSION, APP_DESCRIPTION } from "../constants";

export interface CLIOptions {
  file: string;
  type: string;
  color?: string;
  stats?: string;
  maxWidth?: string;
  layout?: string;
  random?: string;
  invert?: string;
  debug?: boolean;
  help?: boolean;
}

export function parseArgs(): CLIOptions {
  const program = new Command();

  program
    .name(APP_NAME)
    .description(APP_DESCRIPTION)
    .version(APP_VERSION, "-v, --version")
    .requiredOption("-f, --file <path>", "Path to SQL schema file")
    .option(
      "-t, --type <type>",
      "Database type (sqlite, mysql, postgres)",
      "sqlite",
    )
    .option(
      "-c, --color [value]",
      "Enable/disable colors (on/off, default: on)",
    )
    .option(
      "-s, --stats [value]",
      "Enable/disable stats display (on/off, default: off)",
    )
    .option("--max-width <columns>", "Maximum width in columns", undefined)
    .option(
      "-l, --layout <type>",
      "Layout type (spaced, compact, detail, default: spaced)",
      "spaced",
    )
    .option(
      "-r, --random [value]",
      "Enable/disable random layout optimization (on/off, default: on)",
      "true",
    )
    .option(
      "-i, --invert [value]",
      "Invert colors for light theme (on/off, default: off)",
    )
    .option(
      "-d, --debug",
      "Enable debug mode (shows checkpoint markers and ruler)",
      false,
    );

  program.parse(process.argv);

  return program.opts() as CLIOptions;
}

export function hasHelpFlag(): boolean {
  return process.argv.some(
    (arg) => arg === "-h" || arg === "--help" || arg === "/?",
  );
}

export function hasVersionFlag(): boolean {
  return process.argv.some((arg) => arg === "-v" || arg === "--version");
}
