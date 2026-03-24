#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const config_1 = require("./config");
const sql_parser_1 = require("./parser/sql-parser");
const layout_engine_1 = require("./layout/layout-engine");
const erd_renderer_1 = require("./renderer/erd-renderer");
const boolean_parser_1 = require("./utils/boolean-parser");
function showHelp() {
    console.log(`
Terminal ER Diagram Generator - Parse SQL schemas and render ERDs

Usage: tui-erd [options]

Options:
  -f, --file <path>        Path to SQL schema file
  -t, --type <type>        Database type (sqlite, mysql, postgres) (default: sqlite)
  -c, --color [value]     Enable/disable colors (on/off, default: on)
  -s, --stats [value]     Enable/disable stats display (on/off, default: off)
  --theme <theme>          Color theme (dark, light)
  --max-width <columns>    Maximum width in columns
  --layout <type>          Layout type (auto)
  -h, --help               Display this help information
  /?                       Display this help information

Example:
  tui-erd -f schema.sql

Version: 1.0.0
Author: Lyn Scott
`);
}
function hasHelpFlag() {
    return process.argv.some(arg => arg === '-h' || arg === '--help' || arg === '/?');
}
function error(message) {
    console.error(`Error: ${message}`);
    process.exit(1);
}
function main() {
    if (hasHelpFlag()) {
        showHelp();
        return;
    }
    const program = new commander_1.Command();
    program
        .name('tui-erd')
        .description('Terminal ER Diagram Generator - Parse SQL schemas and render ERDs')
        .version('1.0.0')
        .requiredOption('-f, --file <path>', 'Path to SQL schema file')
        .option('-t, --type <type>', 'Database type (sqlite, mysql, postgres)', 'sqlite')
        .option('-c, --color [value]', 'Enable/disable colors (on/off, default: on)')
        .option('-s, --stats [value]', 'Enable/disable stats display (on/off, default: off)')
        .option('--theme <theme>', 'Color theme (dark, light)', undefined)
        .option('--max-width <columns>', 'Maximum width in columns', undefined)
        .option('--layout <type>', 'Layout type (auto)', undefined)
        .parse(process.argv);
    const cliOptions = program.opts();
    const colorValue = (0, boolean_parser_1.parseBooleanValue)(cliOptions.color);
    const statsValue = (0, boolean_parser_1.parseBooleanValue)(cliOptions.stats);
    const cliArgs = {
        maxWidth: cliOptions.maxWidth ? parseInt(cliOptions.maxWidth, 10) : undefined,
        color: colorValue,
        stats: statsValue,
        theme: cliOptions.theme,
        layout: cliOptions.layout,
    };
    const config = (0, config_1.loadConfig)(cliArgs);
    const filePath = path.resolve(cliOptions.file);
    if (!fs.existsSync(filePath)) {
        error(`File not found: ${filePath}`);
    }
    if (cliOptions.type !== 'sqlite') {
        error(`Unsupported database type: ${cliOptions.type}. Currently only 'sqlite' is supported.`);
    }
    let sqlContent;
    try {
        sqlContent = fs.readFileSync(filePath, 'utf-8');
    }
    catch (err) {
        error(`Failed to read file: ${err.message}`);
    }
    let ir;
    try {
        ir = (0, sql_parser_1.parseSql)(sqlContent);
    }
    catch (err) {
        error(`SQL parsing error: ${err.message}`);
    }
    const layoutEngine = new layout_engine_1.LayoutEngine({
        maxWidth: config.maxWidth,
    });
    const { positions, gridMeta } = layoutEngine.layout(ir.tables);
    const renderer = new erd_renderer_1.ERDRenderer({
        color: config.color,
        stats: config.stats,
        theme: config.theme,
    });
    const output = renderer.render(ir.tables, positions, gridMeta, {
        dbType: cliOptions.type,
    });
    console.log(output);
}
main();
//# sourceMappingURL=index.js.map