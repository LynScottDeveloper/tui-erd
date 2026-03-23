#!/usr/bin/env node

const { program } = require('commander');
const path = require('path');
const fs = require('fs');
const { loadConfig } = require('./config');
const { parseSql } = require('./parser/sql-parser');
const { LayoutEngine } = require('./layout/layout-engine');
const { ERDRenderer } = require('./renderer/erd-renderer');
const { parseBooleanValue } = require('./utils/boolean-parser');

const DEFAULT_OPTIONS = {
  maxWidth: 80,
  color: true,
  theme: 'dark',
  layout: 'auto',
};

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

function error(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function main() {
  const colorValue = parseBooleanValue(cliOptions.color);
  const statsValue = parseBooleanValue(cliOptions.stats);

  const cliArgs = {
    maxWidth: cliOptions.maxWidth ? parseInt(cliOptions.maxWidth, 10) : undefined,
    color: colorValue,
    stats: statsValue,
    theme: cliOptions.theme,
    layout: cliOptions.layout,
  };

  const config = loadConfig(cliArgs);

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
  } catch (err) {
    error(`Failed to read file: ${err.message}`);
  }

  let ir;
  try {
    ir = parseSql(sqlContent);
  } catch (err) {
    error(`SQL parsing error: ${err.message}`);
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
