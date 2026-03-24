"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.showHelp = showHelp;
const constants_1 = require("../constants");
function showHelp() {
    console.log(`
${constants_1.APP_DESCRIPTION}

Usage: ${constants_1.APP_NAME} [options]

Options:
  -f, --file <path>        Path to SQL schema file
  -t, --type <type>        Database type (sqlite, mysql, postgres) (default: sqlite)
  -c, --color [value]     Enable/disable colors (on/off, default: on)
  -s, --stats [value]     Enable/disable stats display (on/off, default: off)
  --theme <theme>          Color theme (dark, light)
  --max-width <columns>   Maximum width in columns
  --layout <type>         Layout type (auto)
  -h, --help              Display this help information
  /?                      Display this help information

Example:
  tui-erd -f schema.sql --type sqlite

Version: ${constants_1.APP_VERSION}
Author: ${constants_1.APP_AUTHOR}
`);
}
//# sourceMappingURL=help.js.map