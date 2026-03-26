import * as fs from "fs";
import * as path from "path";
import { CLIOptions } from "../parser";
import { loadConfig } from "../../config";
import { parseSql } from "../../parser/sql-parser";
import { LayoutEngine } from "../../layout/layout-engine";
import { ERDRenderer } from "../../renderer/erd-renderer";
import { parseBooleanValue } from "../../utils/boolean-parser";
import { validateIR } from "../../model";

const SUPPORTED_DATABASES = [
  "sqlite",
  "mysql",
  "postgres",
  "oracle",
  "sqlserver",
  "mariadb",
];

function error(message: string): never {
  console.error(`Error: ${message}`);
  process.exit(1);
}

export const renderAction = {
  name: "render",
  execute(opts: CLIOptions): void {
    try {
      const colorValue = parseBooleanValue(opts.color);
      const statsValue = parseBooleanValue(opts.stats);
      const invertValue = parseBooleanValue(opts.invert);

      const cliArgs = {
        maxWidth: opts.maxWidth ? parseInt(opts.maxWidth, 10) : undefined,
        color: colorValue,
        stats: statsValue,
        layout: (["spaced", "compact", "detail"].includes(opts.layout || "")
          ? opts.layout
          : "spaced") as "spaced" | "compact" | "detail",
        debug: opts.debug,
        invert: invertValue,
      };

      const config = loadConfig(cliArgs);

      const filePath = path.resolve(opts.file);
      if (!fs.existsSync(filePath)) {
        error(`File not found: ${filePath}`);
      }

      if (!SUPPORTED_DATABASES.includes(opts.type)) {
        error(
          `Unsupported database type: ${opts.type}. Supported: ${SUPPORTED_DATABASES.join(", ")}`,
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
        ir = parseSql(sqlContent, { dbType: opts.type as any });
      } catch (err) {
        error(`SQL parsing error: ${(err as Error).message}`);
      }

      // Validate parsed schema
      try {
        validateIR(ir);
      } catch (err) {
        error(`Schema validation failed: ${(err as Error).message}`);
      }

      // Check for empty table set
      if (!ir.tables || ir.tables.length === 0) {
        console.log("No tables found in schema.");
        return;
      }

      const layoutEngine = new LayoutEngine({
        maxWidth: config.maxWidth,
        random: parseBooleanValue(opts.random),
        layout: config.layout,
      });

      // Wrap layout in try-catch
      let positions, grid;
      try {
        const result =
          parseBooleanValue(opts.random) !== false
            ? layoutEngine.getBestLayout(ir.tables)
            : layoutEngine.layout(ir.tables);
        positions = result.positions;
        grid = result.grid;
      } catch (err) {
        error(`Failed to layout diagram: ${(err as Error).message}`);
      }

      const renderer = new ERDRenderer({
        color: config.color,
        stats: config.stats,
        debug: config.debug,
        layout: config.layout,
        invert: config.invert,
      });

      // Wrap render in try-catch
      let output;
      try {
        output = renderer.render(ir.tables, positions, grid, {
          dbType: opts.type,
        });
      } catch (err) {
        error(`Failed to render diagram: ${(err as Error).message}`);
      }

      console.log(output);
    } catch (err) {
      // Outer catch for any unexpected errors
      error(`Unexpected error: ${(err as Error).message}`);
    }
  },
};
