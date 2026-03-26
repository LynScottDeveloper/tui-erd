import {
  APP_NAME,
  APP_VERSION,
  APP_AUTHOR,
  APP_DESCRIPTION,
} from "../constants";

const isDevMode = process.env.NODE_ENV === "development";

export function showHelp(): void {
  let debugLine = "";
  if (isDevMode) {
    debugLine =
      "  -d, --debug             Enable debug mode (shows checkpoint markers)\n";
  }

  console.log(`
${APP_DESCRIPTION}

Usage: ${APP_NAME} [options]

Options:
  -f, --file <path>        Path to SQL schema file
  -t, --type <type>        Database type (sqlite, mysql, postgres) (default: sqlite)
  -c, --color [value]     Enable/disable colors (on/off, default: on)
  -s, --stats [value>     Enable/disable stats display (on/off, default: off)
  --max-width <columns>   Maximum width in columns
  -l, --layout <type>    Layout type (spaced, compact, default: spaced)
  -i, --invert [value]    Invert colors for light theme (on/off, default: off)
  -r, --random [value]    Enable/disable random layout optimization (on/off, default: on)${debugLine ? "\n" + debugLine : ""}
  -h, --help              Display this help information
  /?                      Display this help information

Example:
  tui-erd -f schema.sql --type sqlite

Version: ${APP_VERSION}
Author: ${APP_AUTHOR}
`);
}
