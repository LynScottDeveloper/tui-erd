#!/usr/bin/env node

import { Command } from "commander";
import * as path from "path";
import * as fs from "fs";
import { loadConfig } from "./config";
import { parseSql } from "./parser/sql-parser";
import { LayoutEngine } from "./layout/layout-engine";
import { ERDRenderer } from "./renderer/erd-renderer";
import { parseBooleanValue } from "./utils/boolean-parser";

interface CLIOptions {
  file: string;
  type: string;
  color?: string;
  stats?: string;
  theme?: string;
  maxWidth?: string;
  layout?: string;
  help?: boolean;
}

function showHelp(): void {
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
  tui-erd -f schema.sql --type sqlite

Version: 1.0.0
Author: Lyn Scott
`);
}

function hasHelpFlag(): boolean {
  return process.argv.some(
    (arg) => arg === "-h" || arg === "--help" || arg === "/?",
  );
}

function error(message: string): never {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function main(): void {
  if (hasHelpFlag()) {
    showHelp();
    return;
  }

  const program = new Command();

  program
    .name("tui-erd")
    .description(
      "Terminal ER Diagram Generator - Parse SQL schemas and render ERDs",
    )
    .version("1.0.0")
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
    .option("--theme <theme>", "Color theme (dark, light)", undefined)
    .option("--max-width <columns>", "Maximum width in columns", undefined)
    .option("--layout <type>", "Layout type (auto)", undefined)
    .parse(process.argv);

  const cliOptions = program.opts() as CLIOptions;

  const colorValue = parseBooleanValue(cliOptions.color);
  const statsValue = parseBooleanValue(cliOptions.stats);

  const cliArgs = {
    maxWidth: cliOptions.maxWidth
      ? parseInt(cliOptions.maxWidth, 10)
      : undefined,
    color: colorValue,
    stats: statsValue,
    theme: cliOptions.theme as "dark" | "light" | undefined,
    layout: cliOptions.layout,
  };

  const config = loadConfig(cliArgs);

  const filePath = path.resolve(cliOptions.file);
  if (!fs.existsSync(filePath)) {
    error(`File not found: ${filePath}`);
  }

  if (cliOptions.type !== "sqlite") {
    error(
      `Unsupported database type: ${cliOptions.type}. Currently only 'sqlite' is supported.`,
    );
  }

  let sqlContent: string;
  try {
    sqlContent = fs.readFileSync(filePath, "utf-8");
  } catch (err) {
    error(`Failed to read file: ${(err as Error).message}`);
  }

  let ir;
  try {
    ir = parseSql(sqlContent);
  } catch (err) {
    error(`SQL parsing error: ${(err as Error).message}`);
  }

  const layoutEngine = new LayoutEngine({
    maxWidth: config.maxWidth,
  });

  const { positions, gridMeta } = layoutEngine.layout(ir.tables);

  const renderer = new ERDRenderer({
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
