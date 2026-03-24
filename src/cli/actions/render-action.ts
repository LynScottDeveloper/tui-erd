import * as fs from "fs";
import * as path from "path";
import { CLIOptions } from "../parser";
import { loadConfig } from "../../config";
import { parseSql } from "../../parser/sql-parser";
import { LayoutEngine } from "../../layout/layout-engine";
import { GridLayoutEngine } from "../../layout/grid-layout";
import { ERDRenderer } from "../../renderer/erd-renderer";
import { parseBooleanValue } from "../../utils/boolean-parser";

const SUPPORTED_DATABASES = ['sqlite', 'mysql', 'postgres', 'oracle', 'sqlserver', 'mariadb'];

function error(message: string): never {
  console.error(`Error: ${message}`);
  process.exit(1);
}

export const renderAction = {
  name: "render",
  execute(opts: CLIOptions): void {
    const colorValue = parseBooleanValue(opts.color);
    const statsValue = parseBooleanValue(opts.stats);

    const cliArgs = {
      maxWidth: opts.maxWidth ? parseInt(opts.maxWidth, 10) : undefined,
      color: colorValue,
      stats: statsValue,
      theme: opts.theme as "dark" | "light" | undefined,
      layout: opts.layout,
    };

    const config = loadConfig(cliArgs);

    const filePath = path.resolve(opts.file);
    if (!fs.existsSync(filePath)) {
      error(`File not found: ${filePath}`);
    }

    if (!SUPPORTED_DATABASES.includes(opts.type)) {
      error(`Unsupported database type: ${opts.type}. Supported: ${SUPPORTED_DATABASES.join(', ')}`);
    }

    let sqlContent: string;
    try {
      sqlContent = fs.readFileSync(filePath, "utf-8");
    } catch (err) {
      error(`Failed to read file: ${(err as Error).message}`);
    }

    let ir;
    try {
      ir = parseSql(sqlContent, { dbType: opts.type as any });
    } catch (err) {
      error(`SQL parsing error: ${(err as Error).message}`);
    }

    const useGridLayout = true;
    let positions;
    let gridMeta;
    let grid;

    if (useGridLayout) {
      const gridLayoutEngine = new GridLayoutEngine({
        maxWidth: config.maxWidth,
      });

      const result = gridLayoutEngine.layout(ir.tables);
      positions = result.positions;
      grid = result.grid;
      
      gridMeta = {
        numTables: { 
          cols: Math.floor((grid.cells[0].length - 1) / 2),
          rows: Math.floor((grid.cells.length - 1) / 2)
        },
        tableCell: { width: grid.cellWidth, height: grid.cellHeight },
        spacing: { width: grid.spacingWidth, height: grid.spacingHeight },
        maxWidth: config.maxWidth,
      };
    } else {
      const layoutEngine = new LayoutEngine({
        maxWidth: config.maxWidth,
      });

      const result = layoutEngine.layout(ir.tables);
      positions = result.positions;
      gridMeta = result.gridMeta;
    }

    const renderer = new ERDRenderer({
      color: config.color,
      stats: config.stats,
      theme: config.theme,
    });

    const output = renderer.render(ir.tables, positions, gridMeta, {
      dbType: opts.type,
    }, grid);
    console.log(output);
  },
};
