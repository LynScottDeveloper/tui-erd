"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseArgs = parseArgs;
exports.hasHelpFlag = hasHelpFlag;
const commander_1 = require("commander");
const constants_1 = require("../constants");
function parseArgs() {
    const program = new commander_1.Command();
    program
        .name(constants_1.APP_NAME)
        .description(constants_1.APP_DESCRIPTION)
        .version(constants_1.APP_VERSION)
        .requiredOption("-f, --file <path>", "Path to SQL schema file")
        .option("-t, --type <type>", "Database type (sqlite, mysql, postgres)", "sqlite")
        .option("-c, --color [value]", "Enable/disable colors (on/off, default: on)")
        .option("-s, --stats [value]", "Enable/disable stats display (on/off, default: off)")
        .option("--theme <theme>", "Color theme (dark, light)", undefined)
        .option("--max-width <columns>", "Maximum width in columns", undefined)
        .option("--layout <type>", "Layout type (auto)", undefined)
        .parse(process.argv);
    return program.opts();
}
function hasHelpFlag() {
    return process.argv.some((arg) => arg === "-h" || arg === "--help" || arg === "/?");
}
//# sourceMappingURL=parser.js.map