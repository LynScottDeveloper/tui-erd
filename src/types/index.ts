export interface ForeignKeyReference {
  table: string;
  column: string;
}

export interface Column {
  name: string;
  type: string;
  nullable?: boolean;
  unique?: boolean;
  indexed?: boolean;
  indexName?: string;
  defaultValue?: string;
}

export interface ForeignKey {
  column: string;
  references: ForeignKeyReference;
}

export class Table implements TableInterface {
  name: string;
  columns: Column[];
  primaryKey: string | null;
  foreignKeys: ForeignKey[];

  constructor(
    name: string,
    columns: Column[] = [],
    primaryKey: string | null = null,
    foreignKeys: ForeignKey[] = [],
  ) {
    this.name = name;
    this.columns = columns.map((c) =>
      c instanceof Table
        ? c
        : {
            name: c.name,
            type: c.type,
            nullable: c.nullable,
            unique: c.unique,
            indexed: c.indexed,
            indexName: c.indexName,
            defaultValue: c.defaultValue,
          },
    );
    this.primaryKey = primaryKey;
    this.foreignKeys = foreignKeys.map((fk) =>
      fk instanceof Table
        ? fk
        : { column: fk.column, references: fk.references },
    );
  }

  getColumn(name: string): Column | undefined {
    return this.columns.find((c) => c.name === name);
  }

  getForeignKeyForColumn(columnName: string): ForeignKey | undefined {
    return this.foreignKeys.find((fk) => fk.column === columnName);
  }

  getReferencedTable(): string[] {
    return [...new Set(this.foreignKeys.map((fk) => fk.references.table))];
  }

  getReferencedBy(): string[] {
    return [...new Set(this.foreignKeys.map((fk) => fk.references.table))];
  }
}

export interface TableInterface {
  name: string;
  columns: Column[];
  primaryKey: string | null;
  foreignKeys: ForeignKey[];
  getColumn(name: string): Column | undefined;
  getForeignKeyForColumn(columnName: string): ForeignKey | undefined;
  getReferencedTable(): string[];
  getReferencedBy(): string[];
}

export interface IR {
  tables: Table[];
}

export interface TablePosition {
  x: number;
  y: number;
  gridCol: number;
  gridRow: number;
  width: number;
  height: number;
}

export interface RenderOptions {
  color?: boolean;
  stats?: boolean;
  dbType?: string;
  debug?: boolean;
  layout?: "spaced" | "compact" | "detail";
  invert?: boolean;
}

export interface Config {
  maxWidth: number;
  color: boolean;
  stats: boolean;
  layout: "spaced" | "compact" | "detail";
  debug: boolean;
  invert: boolean;
}

export interface CLIOptions {
  file: string;
  type: string;
  color?: boolean | undefined;
  stats?: boolean | undefined;
  maxWidth?: string;
  layout?: string;
}

export interface TableData {
  table: Table;
  pos: TablePosition;
  width: number;
  height: number;
  lines: string[];
  renderedWidth: number;
  pkPositions: number[];
  fkPositions: number[];
}

export interface LayoutOptions {
  maxWidth?: number;
  spacingWidth?: number;
  spacingHeight?: number;
  random?: boolean;
  layout?: "spaced" | "compact" | "detail";
}

export enum CellType {
  TABLE = "TABLE",
  SPACING = "SPACING",
  CHECKPOINT = "CHECKPOINT",
}

export interface Cell {
  x: number;
  y: number;
  width: number;
  height: number;
  type: CellType;
  gridX: number;
  gridY: number;
}

export interface Checkpoint {
  x: number;
  y: number;
  width: number;
  height: number;
  gridX: number;
  gridY: number;
  neighbors: Checkpoint[];
}

export interface Grid {
  cells: Cell[][];
  checkpoints: Checkpoint[];
  tablePositions: Map<
    string,
    { cellX: number; cellY: number; x: number; y: number }
  >;
  cellWidth: number;
  cellHeight: number;
  spacingWidth: number;
  spacingHeight: number;
  totalWidth: number;
  totalHeight: number;
}

export interface PathPoint {
  x: number;
  y: number;
  checkpoint: Checkpoint;
}
