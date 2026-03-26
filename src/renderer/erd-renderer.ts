import {
  Table,
  TablePosition,
  TableData,
  RenderOptions,
  Grid,
  CellType,
} from "../types";
import { TableRenderer } from "./table-renderer";
import { LineRenderer } from "./line-renderer";

/**
 * Renders the complete Entity-Relationship Diagram to a formatted string.
 * Handles ANSI color codes, relationship lines between tables, optional statistics,
 * and debug mode markers for development.
 *
 * Constructor Parameters:
 * @param options.color Enable ANSI colors (default: true)
 * @param options.stats Show schema statistics at the end (default: false)
 * @param options.debug Enable debug markers (checkpoints and ruler) (default: false)
 * @param options.invert Invert colors for light theme (white background) (default: false)
 * @param options.layout Layout type: 'spaced', 'compact', or 'detail' (default: 'spaced')
 */
export class ERDRenderer {
  private colorEnabled: boolean;
  private statsEnabled: boolean;
  private debugEnabled: boolean;
  private invertEnabled: boolean;
  private layoutType: "spaced" | "compact" | "detail";
  private tableRenderer: TableRenderer;

  constructor(options: RenderOptions = {}) {
    this.colorEnabled = options.color !== false;
    this.statsEnabled = options.stats === true;
    this.debugEnabled = options.debug === true;
    this.invertEnabled = options.invert === true;
    this.layoutType = options.layout || "spaced";
    this.tableRenderer = new TableRenderer();
  }

  render(
    tables: Table[],
    positions: Map<string, TablePosition>,
    grid: Grid,
    options: RenderOptions = {},
  ): string {
    if (!tables || tables.length === 0) {
      return "No tables found in schema.";
    }

    const tableData: TableData[] = tables.map((table) => {
      const pos = positions.get(table.name);
      if (!pos) {
        throw new Error(`No position found for table: ${table.name}`);
      }
      let rendered;
      if (this.layoutType === "detail") {
        rendered = this.tableRenderer.renderDetail(table, pos.x, pos.y);
      } else {
        const tableWidth = this.tableRenderer.calculateWidth(table);
        rendered = this.tableRenderer.render(table, pos.x, pos.y, tableWidth);
      }
      return {
        table,
        pos,
        ...rendered,
      };
    });

    const output = this.formatOutput(tableData, grid);

    if (this.statsEnabled) {
      const stats = this.calculateStats(tables, options.dbType || "sqlite");
      return output + this.formatStats(stats);
    }

    return output;
  }

  private formatOutput(tableData: TableData[], grid: Grid): string {
    const minY = Math.min(...tableData.map((t) => t.pos.y));
    const maxY = Math.max(...tableData.map((t) => t.pos.y + t.height));
    const maxX = grid ? grid.totalWidth + 20 : 150;

    const charGrid: string[][] = [];
    for (let y = 0; y < maxY + 20; y++) {
      charGrid.push(new Array(maxX).fill(" "));
    }

    const tableBounds = new Set<string>();
    for (const td of tableData) {
      for (let row = 0; row < td.lines.length; row++) {
        for (let col = 0; col < td.lines[row].length; col++) {
          charGrid[td.pos.y + row][td.pos.x + col] = td.lines[row][col];
          tableBounds.add(`${td.pos.x + col},${td.pos.y + row}`);
        }
      }
    }

    const lineRenderer = new LineRenderer(
      charGrid,
      tableBounds,
      tableData,
      grid,
    );

    if (this.layoutType !== "detail") {
      for (const td of tableData) {
        for (const fk of td.table.foreignKeys) {
          const refTd = tableData.find(
            (t) => t.table.name === fk.references.table,
          );
          if (!refTd) continue;

          const fkY = this.tableRenderer.getColumnY(
            td.table,
            fk.column,
            td.pos.y,
          );
          const pkY = this.tableRenderer.getColumnY(
            refTd.table,
            fk.references.column,
            refTd.pos.y,
          );

          const sourceLeft = td.pos.x;
          const sourceRight = td.pos.x + td.renderedWidth;
          const targetLeft = refTd.pos.x;
          const targetRight = refTd.pos.x + refTd.renderedWidth;

          const options = [
            { sX: sourceRight, sSide: "right", tX: targetLeft, tSide: "left" },
            {
              sX: sourceRight,
              sSide: "right",
              tX: targetRight,
              tSide: "right",
            },
            { sX: sourceLeft, sSide: "left", tX: targetLeft, tSide: "left" },
            { sX: sourceLeft, sSide: "left", tX: targetRight, tSide: "right" },
          ];

          const bestOption = options.sort((a, b) => {
            const distA = Math.abs(a.sX - a.tX);
            const distB = Math.abs(b.sX - b.tX);

            const penaltyA =
              (a.sSide === "left" && a.sX < 5 ? 50 : 0) +
              (a.tSide === "left" && a.tX < 5 ? 50 : 0);
            const penaltyB =
              (b.sSide === "left" && b.sX < 5 ? 50 : 0) +
              (b.tSide === "left" && b.tX < 5 ? 50 : 0);

            return distA + penaltyA - (distB + penaltyB);
          })[0];

          const direction = bestOption.tX < bestOption.sX ? "left" : "right";

          lineRenderer.drawLine(
            { x: bestOption.sX, y: fkY, side: bestOption.sSide },
            { x: bestOption.tX, y: pkY, side: bestOption.tSide },
            fk.column,
            direction,
            td,
            refTd,
            fk,
          );
        }
      }
    }

    const relMap = lineRenderer.getRelationshipMap();

    if (this.debugEnabled && grid && grid.cells) {
      const ruler = this.generateDebugRuler(grid.totalWidth);
      // Ruler is rendered as a separate prepended string so the blank separator
      // line between it and the diagram is never filtered out by content checks.

      const tableCornerMarkers = new Set<string>();
      const spacingCornerMarkers = new Set<string>();

      for (let gy = 0; gy < grid.cells.length; gy++) {
        for (let gx = 0; gx < grid.cells[gy].length; gx++) {
          const cell = grid.cells[gy][gx];
          const cornerX = cell.x + cell.width - 1;
          const cornerY = cell.y;

          if (
            cornerY < 0 ||
            cornerY >= charGrid.length ||
            cornerX < 0 ||
            cornerX >= maxX
          )
            continue;

          const isLine = relMap.has(`${cornerX},${cornerY}`);
          if (isLine) continue;

          const isTableCell = gx % 2 === 0 && gy % 2 === 0; // table cells at even col, even row
          const isTableContent = tableBounds.has(`${cornerX},${cornerY}`);

          if (isTableContent) continue;

          // Skip corner markers on the ruler row
          if (cornerY === 0) continue;

          const isAdjacentToTableCell =
            gy > 0 && gx % 2 === 0 && (gy - 1) % 2 === 0;

          if (isAdjacentToTableCell) {
            tableCornerMarkers.add(`${cornerX},${cornerY}`);
          } else {
            spacingCornerMarkers.add(`${cornerX},${cornerY}`);
          }
          charGrid[cornerY][cornerX] = "+";
        }
      }

      for (const cp of grid.checkpoints) {
        if (cp.y < 0 || cp.y >= charGrid.length || cp.x < 0 || cp.x >= maxX)
          continue;
        // Skip checkpoints on the ruler row
        if (cp.y === 0) continue;

        // Skip checkpoints if they are actually inside a table cell
        // (this is a safety check as checkpoints should only be in spacing cells)
        if (
          grid.cells[cp.gridY] &&
          grid.cells[cp.gridY][cp.gridX] &&
          grid.cells[cp.gridY][cp.gridX].type === CellType.TABLE
        ) {
          continue;
        }

        charGrid[cp.y][cp.x] = "@";
      }

      if (this.colorEnabled) {
        return (
          "\n\n" +
          ruler +
          "\n\n" +
          this.applyColors(
            charGrid,
            tableBounds,
            relMap,
            tableData,
            tableCornerMarkers,
            spacingCornerMarkers,
            minY,
            maxY,
          ) +
          "\n\n"
        );
      }

      const debugLines: string[] = [];
      for (let y = 0; y < charGrid.length; y++) {
        const line = charGrid[y].join("");
        if (line.trim()) {
          debugLines.push(line.trimEnd());
        } else if (this.layoutType === "detail" && y >= minY && y < maxY) {
          debugLines.push("");
        }
      }
      return "\n\n" + ruler + "\n\n" + debugLines.join("\n") + "\n\n";
    }

    if (this.colorEnabled || this.invertEnabled) {
      return (
        "\n\n" +
        this.applyColors(
          charGrid,
          tableBounds,
          relMap,
          tableData,
          undefined,
          undefined,
          minY,
          maxY,
        ) +
        "\n\n"
      );
    }

    const lines: string[] = [];
    for (let y = 0; y < charGrid.length; y++) {
      const line = charGrid[y].join("");
      if (line.trim()) {
        lines.push(line.trimEnd());
      } else if (this.layoutType === "detail" && y >= minY && y < maxY) {
        lines.push("");
      }
    }

    return "\n\n" + lines.join("\n") + "\n\n";
  }

  /**
   * Applies ANSI color codes to the character grid based on content type.
   * Handles table content, relationship lines, and debug markers.
   * Supports both dark theme (default) and light theme (inverted) color schemes.
   *
   * @param charGrid The 2D array of characters representing the diagram
   * @param tableBounds Coordinates that belong to table boxes
   * @param relMap Map of coordinates to relationship IDs for line coloring
   * @param tableData metadata about rendered tables (for PK/FK highlighting)
   * @param tableCornerMarkers Coordinates of table corners (debug mode)
   * @param spacingCornerMarkers Coordinates of spacing cell corners (debug mode)
   * @param minY Minimum Y coordinate with content
   * @param maxY Maximum Y coordinate with content
   * @returns A single string with ANSI color codes applied
   */
  private applyColors(
    charGrid: string[][],
    tableBounds: Set<string>,
    relMap: Map<string, number>,
    tableData: TableData[],
    tableCornerMarkers?: Set<string>,
    spacingCornerMarkers?: Set<string>,
    minY: number = 0,
    maxY: number = 0,
  ): string {
    const BG_WHITE = "\x1b[47m";
    const FG_BLACK = "\x1b[30m";
    const PK_FG = "\x1b[38;5;82m";
    const FK_FG = "\x1b[38;5;75m";
    // When color is off but invert is on, PK/FK get invert bg+black text (no colored highlight)
    const PK_COLOR = this.colorEnabled
      ? this.invertEnabled
        ? BG_WHITE + PK_FG
        : PK_FG
      : this.invertEnabled
        ? BG_WHITE + FG_BLACK
        : "";
    const FK_COLOR = this.colorEnabled
      ? this.invertEnabled
        ? BG_WHITE + FK_FG
        : FK_FG
      : this.invertEnabled
        ? BG_WHITE + FG_BLACK
        : "";
    const INVERT_TABLE = this.invertEnabled ? BG_WHITE + FG_BLACK : "";
    const DEBUG_COLOR = "\x1b[38;5;82m";
    const SPACING_CORNER_COLOR = "\x1b[38;5;51m";
    const RESET = "\x1b[0m";

    const REL_COLORS = [
      "\x1b[38;5;75m", // Light Blue
      "\x1b[38;5;202m", // Orange
      "\x1b[38;5;226m", // Yellow
      "\x1b[38;5;201m", // Magenta
      "\x1b[38;5;51m", // Cyan
      "\x1b[38;5;214m", // Gold
      "\x1b[38;5;117m", // Light Sky Blue
      "\x1b[38;5;157m", // Seafoam Green
      "\x1b[38;5;219m", // Hot Pink
    ];

    // Build PK/FK marker position sets for per-character coloring in invert mode
    const pkMarkers = new Set<string>();
    const fkMarkers = new Set<string>();

    if (this.invertEnabled) {
      for (const td of tableData) {
        for (const pkIdx of td.pkPositions) {
          const y = td.pos.y + 3 + pkIdx;
          // Mark "* " chars: '*' at pos.x+2, ' ' at pos.x+3
          pkMarkers.add(`${td.pos.x + 2},${y}`);
          pkMarkers.add(`${td.pos.x + 3},${y}`);
        }
        for (const fkIdx of td.fkPositions) {
          const y = td.pos.y + 3 + fkIdx;
          // Find "(FK)" in this row
          for (let x = td.pos.x; x < td.pos.x + td.renderedWidth; x++) {
            if (
              charGrid[y] &&
              charGrid[y][x] === "(" &&
              charGrid[y][x + 1] === "F" &&
              charGrid[y][x + 2] === "K" &&
              charGrid[y][x + 3] === ")"
            ) {
              pkMarkers.delete(`${x},${y}`);
              fkMarkers.add(`${x},${y}`);
              fkMarkers.add(`${x + 1},${y}`);
              fkMarkers.add(`${x + 2},${y}`);
              fkMarkers.add(`${x + 3},${y}`);
            }
          }
        }
      }
    }

    const result: string[] = [];
    for (let y = 0; y < charGrid.length; y++) {
      let coloredLine = "";
      let hasContent = false;

      for (let x = 0; x < charGrid[y].length; x++) {
        const char = charGrid[y][x];
        const isTable = tableBounds.has(`${x},${y}`);
        const relId = relMap.get(`${x},${y}`);

        if (isTable) {
          if (this.invertEnabled) {
            const posKey = `${x},${y}`;
            if (pkMarkers.has(posKey)) {
              coloredLine += PK_COLOR + char + RESET;
            } else if (fkMarkers.has(posKey)) {
              coloredLine += FK_COLOR + char + RESET;
            } else {
              coloredLine += INVERT_TABLE + char + RESET;
            }
          } else {
            coloredLine += char;
          }
        } else if (this.colorEnabled && char === "@") {
          coloredLine += DEBUG_COLOR + char + RESET;
        } else if (this.colorEnabled && tableCornerMarkers?.has(`${x},${y}`)) {
          coloredLine += DEBUG_COLOR + char + RESET;
        } else if (
          this.colorEnabled &&
          spacingCornerMarkers?.has(`${x},${y}`)
        ) {
          coloredLine += SPACING_CORNER_COLOR + char + RESET;
        } else if (this.colorEnabled && relId !== undefined && char !== " ") {
          const color = REL_COLORS[relId % REL_COLORS.length];
          coloredLine += color + char + RESET;
        } else {
          coloredLine += char;
        }

        if (char !== " ") hasContent = true;
      }

      if (hasContent) {
        let finalLine = coloredLine.trimEnd();

        // Post-process table-specific markers (PK/FK) — only in non-invert mode
        // In invert mode, PK/FK colors are applied per-character above
        if (!this.invertEnabled) {
          if (finalLine.includes("*")) {
            finalLine = finalLine.replace(
              /\| \* /g,
              "| " + PK_COLOR + "* " + RESET,
            );
          }
          if (finalLine.includes("(FK)")) {
            finalLine = finalLine.replace(/\(FK\)/g, FK_COLOR + "(FK)" + RESET);
          }
        }

        result.push(finalLine);
      } else if (this.layoutType === "detail" && y >= minY && y < maxY) {
        result.push("");
      }
    }

    return result.join("\n");
  }

  /**
   * Aggregates schema-wide statistics for display.
   *
   * @param tables List of all parsed tables
   * @param dbType The database engine type
   * @returns An object containing summary metrics
   */
  private calculateStats(
    tables: Table[],
    dbType: string,
  ): {
    dbType: string;
    tables: number;
    relationships: number;
    columns: number;
  } {
    const tableCount = tables.length;
    let relationshipCount = 0;
    let columnCount = 0;

    for (const table of tables) {
      relationshipCount += table.foreignKeys.length;
      columnCount += table.columns.length;
    }

    return {
      dbType,
      tables: tableCount,
      relationships: relationshipCount,
      columns: columnCount,
    };
  }

  private formatStats(stats: {
    dbType: string;
    tables: number;
    relationships: number;
    columns: number;
  }): string {
    const labelWidth = 15;
    const lines: string[] = [];
    lines.push("");
    lines.push("Schema Stats:");
    lines.push(`  ${"Database:".padEnd(labelWidth)} ${stats.dbType}`);
    lines.push(`  ${"Tables:".padEnd(labelWidth)} ${stats.tables}`);
    lines.push(
      `  ${"Relationships:".padEnd(labelWidth)} ${stats.relationships}`,
    );
    lines.push(`  ${"Columns:".padEnd(labelWidth)} ${stats.columns}`);
    return lines.join("\n");
  }

  private generateDebugRuler(maxWidth: number): string {
    let ruler = "";
    for (let i = 0; i < maxWidth; i++) {
      if ((i + 1) % 10 === 0) {
        ruler += (Math.floor((i + 1) / 10) % 10).toString();
      } else {
        ruler += "-";
      }
    }
    return ruler;
  }
}
