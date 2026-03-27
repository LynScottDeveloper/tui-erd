import { Column, ForeignKey, Table, IR, TypeDefinition, IndexDefinition } from "../types";

export type DatabaseType =
  | "sqlite"
  | "mysql"
  | "postgres"
  | "oracle"
  | "sqlserver"
  | "mariadb";

export interface ParserOptions {
  dbType?: DatabaseType;
}

/**
 * Abstract base class for database-specific SQL parsers.
 * Parses raw SQL schema definitions into an intermediate representation (IR) with tables,
 * columns, primary keys, and foreign key relationships.
 *
 * Constructor Parameters:
 * @param dbType Database type (sqlite, mysql, postgres, oracle, sqlserver, mariadb)
 */
export abstract class SqlParser {
  protected dbType: DatabaseType;

  constructor(dbType: DatabaseType = "sqlite") {
    this.dbType = dbType;
  }

  abstract parse(sqlContent: string): IR;

  protected extractTypeStatements(statements: string[]): string[] {
    return statements.filter((stmt) => /^CREATE\s+TYPE\b/i.test(stmt));
  }

  protected extractIndexStatements(statements: string[]): string[] {
    return statements.filter((stmt) => /^CREATE\s+(?:UNIQUE\s+)?INDEX\b/i.test(stmt));
  }

  protected abstract parseType(statement: string): TypeDefinition | null;

  protected parseIndex(statement: string): IndexDefinition | null {
    const match = statement.match(
      /CREATE\s+(UNIQUE\s+)?INDEX\s+(?:IF\s+NOT\s+EXISTS\s+)?([`"'\w.]+)\s+ON\s+([`"'\w.]+)\s*\(([^)]+)\)/i,
    );
    if (match) {
      return {
        unique: !!match[1],
        name: match[2].replace(/[`"']/g, ""),
        table: match[3].replace(/[`"']/g, ""),
        columns: match[4].split(",").map((c) => c.trim().replace(/[`"']/g, "")),
      };
    }
    return null;
  }

  /**
   * Extracts individual SQL statements from a raw SQL string,
   * correctly handling semicolons that appear inside parentheses
   * (which are common in column definitions or constraints).
   *
   * @param sqlContent Raw SQL content
   * @returns Array of trimmed SQL statements
   */
  protected extractStatements(sqlContent: string): string[] {
    const statements: string[] = [];
    let current = "";
    let parenDepth = 0;

    for (let i = 0; i < sqlContent.length; i++) {
      const char = sqlContent[i];

      if (char === "(") {
        parenDepth++;
        current += char;
      } else if (char === ")") {
        parenDepth--;
        current += char;
      } else if (char === ";" && parenDepth === 0) {
        current += char;
        statements.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }

    if (current.trim()) {
      statements.push(current.trim());
    }

    return statements;
  }

  protected splitIntoParts(body: string): string[] {
    const parts: string[] = [];
    let current = "";
    let parenDepth = 0;

    for (let i = 0; i < body.length; i++) {
      const char = body[i];

      if (char === "(") {
        parenDepth++;
        current += char;
      } else if (char === ")") {
        parenDepth--;
        current += char;
      } else if (char === "," && parenDepth === 0) {
        parts.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }

    if (current.trim()) {
      parts.push(current.trim());
    }

    return parts;
  }

  protected resolveForeignKeys(tables: Table[]): void {
    const tableMap = new Map<string, Table>();
    for (const table of tables) {
      tableMap.set(table.name.toLowerCase(), table);
    }

    for (const table of tables) {
      for (const fk of table.foreignKeys) {
        const refTableName = fk.references.table.toLowerCase();
        const refTable = tableMap.get(refTableName);
        const refColumn = fk.references.column.replace(/^`|`$/g, "");
        if (refTable) {
          const hasRefCol = refTable.columns.some((c) => c.name === refColumn);
          if (!hasRefCol) {
            refTable.columns.push({
              name: refColumn,
              type: "INTEGER",
            });
          }
        }
      }
    }
  }

  protected resolveIndexes(tables: Table[], indexes: IndexDefinition[]): void {
    const tableMap = new Map<string, Table>();
    for (const table of tables) {
      tableMap.set(table.name.toLowerCase(), table);
    }

    for (const idx of indexes) {
      const dbTable = tableMap.get(idx.table.toLowerCase());
      if (dbTable) {
        for (const colName of idx.columns) {
          const dbCol = dbTable.columns.find(c => c.name.toLowerCase() === colName.toLowerCase());
          if (dbCol) {
            dbCol.indexed = true;
            dbCol.indexName = idx.name;
          }
        }
      }
    }
  }

  protected resolveCustomTypes(tables: Table[], customTypes: TypeDefinition[]): void {
    const typeMap = new Map<string, TypeDefinition>();
    for (const ct of customTypes) {
      typeMap.set(ct.name.toLowerCase(), ct);
    }

    for (const table of tables) {
      for (const col of table.columns) {
        // Handle ENUM vs basic types. Type matching could be tricky with sizing e.g. VARCHAR(255).
        // Custom types are usually exact names.
        const cType = col.type.toLowerCase().split('(')[0].trim();
        const tDef = typeMap.get(cType);
        if (tDef) {
          col.customType = tDef;
        }
      }
    }
  }

  protected parseTableName(statement: string): string | null {
    const match = statement.match(
      /CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(?:[`"'\[])?([\w.]+)(?:[`"'\]])?\s*\(([\s\S]*)\)/i,
    );
    return match ? match[1] : null;
  }

  /**
   * Parses the body of a CREATE TABLE statement (the part inside the parentheses).
   * It handles column definitions, PRIMARY KEY constraints, FOREIGN KEY constraints,
   * UNIQUE constraints, and INDEX/KEY declarations.
   *
   * @param tableName The name of the table being parsed
   * @param tableBody The raw string of the table body
   * @param parseColumn A database-specific callback to parse a single column definition
   * @returns A Table object populated with columns and metadata
   */
  protected parseTableBody(
    tableName: string,
    tableBody: string,
    parseColumn: (colDef: string) => { name: string; type: string } | null,
  ): Table {
    const columns: Column[] = [];
    let primaryKey: string | null = null;
    const foreignKeyConstraints: ForeignKey[] = [];
    const uniqueColumns = new Set<string>();
    const indexedColumns = new Map<string, string>(); // colName -> indexName

    const bodyParts = this.splitIntoParts(tableBody);

    for (const part of bodyParts) {
      const trimmed = part.trim();

      if (/^PRIMARY\s+KEY\b/i.test(trimmed)) {
        const pkMatch = trimmed.match(/\(\s*(\w+)\s*\)/i);
        if (pkMatch) {
          primaryKey = pkMatch[1];
        }
      } else if (/\bFOREIGN\s+KEY\b/i.test(trimmed)) {
        const fkMatch = trimmed.match(
          /FOREIGN\s+KEY\s*\(\s*([^)]+)\s*\)\s*REFERENCES\s+[`"']?(\w+)[`"']?\s*\(\s*([^)]+)\s*\)/i,
        );
        if (fkMatch) {
          foreignKeyConstraints.push({
            column: fkMatch[1].replace(/^`|`$/g, "").trim(),
            references: {
              table: fkMatch[2].replace(/^`|`$/g, "").trim(),
              column: fkMatch[3].replace(/^`|`$/g, "").trim(),
            },
          });
        }
      } else if (/^(?:CONSTRAINT\s+\w+\s+)?UNIQUE\b/i.test(trimmed)) {
        const uqMatch = trimmed.match(/UNIQUE\s*\(\s*([^)]+)\s*\)/i);
        if (uqMatch) {
          uqMatch[1]
            .split(",")
            .forEach((col) => uniqueColumns.add(col.replace(/[`"'\s]/g, "")));
        }
      } else if (/^(?:INDEX|KEY)\b/i.test(trimmed)) {
        const idxMatch = trimmed.match(
          /(?:INDEX|KEY)\s+[`"']?(\w+)[`"']?\s*\(\s*([^)]+)\s*\)/i,
        );
        if (idxMatch) {
          const idxName = idxMatch[1];
          idxMatch[2]
            .split(",")
            .forEach((col) =>
              indexedColumns.set(col.replace(/[`"'\s]/g, ""), idxName),
            );
        }
      }
    }

    for (const part of bodyParts) {
      const trimmed = part.trim();

      if (/^PRIMARY\s+KEY\b/i.test(trimmed)) continue;
      if (/^FOREIGN\s+KEY\b/i.test(trimmed)) continue;
      if (/^CONSTRAINT.*PRIMARY\s+KEY\b/i.test(trimmed)) continue;
      if (/^(?:CONSTRAINT|CHECK|UNIQUE|INDEX|KEY)\b/i.test(trimmed)) continue;
      if (!trimmed) continue;

      const colResult = parseColumn(trimmed);
      if (colResult) {
        const colName = colResult.name;
        let colType = colResult.type;

        if (!primaryKey && /PRIMARY\s+KEY\b/i.test(trimmed)) {
          primaryKey = colName;
        }

        let fkInfo: ForeignKey | null = null;
        const refMatch = trimmed.match(
          /REFERENCES\s+[`"']?(\w+)[`"']?\s*\(\s*([^)]+)\s*\)/i,
        );
        if (refMatch) {
          fkInfo = {
            column: colName.replace(/^`|`$/g, ""),
            references: {
              table: refMatch[1].replace(/^`|`$/g, ""),
              column: refMatch[2].replace(/^`|`$/g, "").trim(),
            },
          };
        }

        // Extract column-level metadata
        const isNotNull = /\bNOT\s+NULL\b/i.test(trimmed);
        const isInlineUnique = /\bUNIQUE\b/i.test(trimmed);
        const defaultMatch = trimmed.match(
          /\bDEFAULT\s+('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|\S+)/i,
        );
        const defaultValue = defaultMatch
          ? defaultMatch[1].replace(/^['"]|['"]$/g, "")
          : undefined;

        columns.push({
          name: colName,
          type: colType,
          nullable: !isNotNull && !/PRIMARY\s+KEY\b/i.test(trimmed),
          unique: isInlineUnique || uniqueColumns.has(colName),
          indexed: indexedColumns.has(colName),
          indexName: indexedColumns.get(colName),
          defaultValue,
        });

        if (fkInfo) {
          foreignKeyConstraints.push(fkInfo);
        }
      }
    }

    return new Table(tableName, columns, primaryKey, foreignKeyConstraints);
  }

  protected extractTableBody(statement: string): string | null {
    const match = statement.match(
      /CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(?:[`"'\[])?([\w.]+)(?:[`"'\]])?\s*\(([\s\S]*)\)/i,
    );
    return match ? match[2] : null;
  }
}
