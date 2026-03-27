import { Table, TablePosition } from "../types";

/**
 * Renders individual table boxes with their columns, primary keys, and foreign key markers.
 * Supports both compact and detail layout modes for displaying table structure.
 * Calculates dimensions needed for the layout engine to position tables correctly.
 */
export class TableRenderer {
  calculateWidth(table: Table): number {
    let maxLen = table.name.length;
    for (const col of table.columns) {
      let colStr = col.name;
      const isPK = table.primaryKey === col.name;
      const isFK = table.foreignKeys.some((fk) => fk.column === col.name);

      if (isPK) {
        colStr = "* " + col.name;
      } else if (isFK) {
        colStr = col.name + " (FK)";
      }

      if (colStr.length > maxLen) {
        maxLen = colStr.length;
      }
    }
    return Math.max(maxLen + 2, 12);
  }

  calculateDetailWidth(table: Table): number {
    const colWidths = this.getDetailColumnWidths(table);
    // name | type | index | unique | nullable | default
    // Each column has 1 space padding on each side, plus separators
    const innerWidth =
      colWidths.name +
      colWidths.type +
      colWidths.index +
      colWidths.unique +
      colWidths.nullable +
      colWidths.defaultVal +
      5; // 5 inner separators "|"
    return Math.max(innerWidth + 2, table.name.length + 2); // +2 for outer "| " padding
  }

  private getDetailColumnWidths(table: Table): {
    name: number;
    type: number;
    index: number;
    unique: number;
    nullable: number;
    defaultVal: number;
  } {
    let nameW = "Name".length;
    let typeW = "Type".length;
    let indexW = "Index".length;
    let uniqueW = "Unique".length;
    let nullableW = "Nullable".length;
    let defaultW = "Default".length;

    for (const col of table.columns) {
      const isPK = table.primaryKey === col.name;
      const isFK = table.foreignKeys.some((fk) => fk.column === col.name);
      let nameStr = col.name;
      if (isPK) nameStr = "* " + col.name;
      else if (isFK) nameStr = col.name + " (FK)";

      nameW = Math.max(nameW, nameStr.length);
      typeW = Math.max(typeW, (col.type || "-").length);
      const indexStr = col.indexed ? col.indexName || "INDEX" : "-";
      indexW = Math.max(indexW, indexStr.length);
      const uniqueStr = col.unique ? "YES" : "-";
      uniqueW = Math.max(uniqueW, uniqueStr.length);
      const nullableStr = col.nullable === false ? "NOT NULL" : "NULL";
      nullableW = Math.max(nullableW, nullableStr.length);
      const defaultStr =
        col.defaultValue !== undefined ? col.defaultValue : "-";
      defaultW = Math.max(defaultW, defaultStr.length);
    }

    // Add 2 for padding (space on each side)
    return {
      name: nameW + 2,
      type: typeW + 2,
      index: indexW + 2,
      unique: uniqueW + 2,
      nullable: nullableW + 2,
      defaultVal: defaultW + 2,
    };
  }

  calculateHeight(table: Table): number {
    return 3 + table.columns.length + 1;
  }

  calculateDetailHeight(table: Table): number {
    let extraRows = 0;
    for (const col of table.columns) {
      if (col.customType && (col.customType.kind === "ENUM" || col.customType.kind === "ALIAS")) {
        extraRows++;
      }
    }
    // top border + header + separator + header-row + separator + columns + extraRows + bottom border
    return 3 + 2 + table.columns.length + extraRows + 1;
  }

  render(
    table: Table,
    x: number,
    y: number,
    width: number,
  ): {
    lines: string[];
    width: number;
    height: number;
    renderedWidth: number;
    pkPositions: number[];
    fkPositions: number[];
  } {
    const lines: string[] = [];
    const pkPositions: number[] = [];
    const fkPositions: number[] = [];

    const horizontalLine = "+" + "-".repeat(width) + "+";
    lines.push(horizontalLine);

    const headerText = (" " + table.name.toUpperCase()).padEnd(width);
    lines.push("|" + headerText + "|");

    lines.push(horizontalLine);

    for (let colIdx = 0; colIdx < table.columns.length; colIdx++) {
      const col = table.columns[colIdx];
      const isPK = table.primaryKey === col.name;
      const isFK = table.foreignKeys.some((fk) => fk.column === col.name);

      let colDisplay = col.name;
      if (isPK) {
        colDisplay = "* " + col.name;
        pkPositions.push(colIdx);
      } else if (isFK) {
        colDisplay = col.name + " (FK)";
        fkPositions.push(colIdx);
      }

      const colLine = (" " + colDisplay).padEnd(width);
      lines.push("|" + colLine + "|");
    }

    lines.push(horizontalLine);

    return {
      lines,
      width,
      height: lines.length,
      renderedWidth: width + 2,
      pkPositions,
      fkPositions,
    };
  }

  getColumnY(table: Table, colName: string, y: number): number {
    const idx = table.columns.findIndex((c) => c.name === colName);
    return y + 3 + idx;
  }

  renderDetail(
    table: Table,
    x: number,
    y: number,
  ): {
    lines: string[];
    width: number;
    height: number;
    renderedWidth: number;
    pkPositions: number[];
    fkPositions: number[];
  } {
    const cw = this.getDetailColumnWidths(table);
    const innerWidth =
      cw.name +
      cw.type +
      cw.index +
      cw.unique +
      cw.nullable +
      cw.defaultVal +
      5;
    const totalWidth = Math.max(innerWidth, table.name.length + 2);

    const lines: string[] = [];
    const pkPositions: number[] = [];
    const fkPositions: number[] = [];

    const horizontalLine = "+" + "-".repeat(totalWidth) + "+";
    const headerSep = "+" + this.detailSep(cw, totalWidth) + "+";

    // Table name header
    lines.push(horizontalLine);
    lines.push("|" + (" " + table.name.toUpperCase()).padEnd(totalWidth) + "|");
    lines.push(horizontalLine);

    // Column headers
    const headerRow = this.detailRow(
      cw,
      totalWidth,
      "Name",
      "Type",
      "Index",
      "Unique",
      "Nullable",
      "Default",
    );
    lines.push("|" + headerRow + "|");
    lines.push(headerSep);

    // Column data
    for (let colIdx = 0; colIdx < table.columns.length; colIdx++) {
      const col = table.columns[colIdx];
      const isPK = table.primaryKey === col.name;
      const isFK = table.foreignKeys.some((fk) => fk.column === col.name);

      let nameStr = col.name;
      if (isPK) {
        nameStr = "* " + col.name;
        pkPositions.push(colIdx);
      } else if (isFK) {
        nameStr = col.name + " (FK)";
        fkPositions.push(colIdx);
      }

      const typeStr = col.type || "-";
      const indexStr = col.indexed ? col.indexName || "INDEX" : "-";
      const uniqueStr = col.unique ? "YES" : "-";
      const nullableStr = col.nullable === false ? "NOT NULL" : "NULL";
      const defaultStr =
        col.defaultValue !== undefined ? col.defaultValue : "-";

      const row = this.detailRow(
        cw,
        totalWidth,
        nameStr,
        typeStr,
        indexStr,
        uniqueStr,
        nullableStr,
        defaultStr,
      );
      lines.push("|" + row + "|");

      if (col.customType) {
        if (col.customType.kind === "ENUM" && col.customType.values) {
          const typeLine = `  ↳ ENUM: ${col.customType.values.join(", ")}`;
          lines.push("|" + typeLine.padEnd(totalWidth) + "|");
        } else if (col.customType.kind === "ALIAS" && col.customType.baseType) {
          const typeLine = `  ↳ ALIAS: ${col.customType.baseType}`;
          lines.push("|" + typeLine.padEnd(totalWidth) + "|");
        }
      }
    }

    lines.push(horizontalLine);

    return {
      lines,
      width: totalWidth,
      height: lines.length,
      renderedWidth: totalWidth + 2,
      pkPositions,
      fkPositions,
    };
  }

  private detailRow(
    cw: {
      name: number;
      type: number;
      index: number;
      unique: number;
      nullable: number;
      defaultVal: number;
    },
    totalWidth: number,
    name: string,
    type: string,
    index: string,
    unique: string,
    nullable: string,
    defaultVal: string,
  ): string {
    const parts = [
      (" " + name).padEnd(cw.name),
      (" " + type).padEnd(cw.type),
      (" " + index).padEnd(cw.index),
      (" " + unique).padEnd(cw.unique),
      (" " + nullable).padEnd(cw.nullable),
      (" " + defaultVal).padEnd(cw.defaultVal),
    ];
    const inner = parts.join("|");
    // Pad to totalWidth if inner is shorter
    return inner.padEnd(totalWidth);
  }

  private detailSep(
    cw: {
      name: number;
      type: number;
      index: number;
      unique: number;
      nullable: number;
      defaultVal: number;
    },
    totalWidth: number,
  ): string {
    const parts = [
      "-".repeat(cw.name),
      "-".repeat(cw.type),
      "-".repeat(cw.index),
      "-".repeat(cw.unique),
      "-".repeat(cw.nullable),
      "-".repeat(cw.defaultVal),
    ];
    const inner = parts.join("+");
    return inner.padEnd(totalWidth, "-");
  }
}
