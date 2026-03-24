import { Column, ForeignKey, Table, IR } from '../types';

export type DatabaseType = 'sqlite' | 'mysql' | 'postgres' | 'oracle' | 'sqlserver' | 'mariadb';

export interface ParserOptions {
  dbType?: DatabaseType;
}

export abstract class SqlParser {
  protected dbType: DatabaseType;

  constructor(dbType: DatabaseType = 'sqlite') {
    this.dbType = dbType;
  }

  abstract parse(sqlContent: string): IR;

  protected extractStatements(sqlContent: string): string[] {
    const statements: string[] = [];
    let current = '';
    let parenDepth = 0;

    for (let i = 0; i < sqlContent.length; i++) {
      const char = sqlContent[i];

      if (char === '(') {
        parenDepth++;
        current += char;
      } else if (char === ')') {
        parenDepth--;
        current += char;
      } else if (char === ';' && parenDepth === 0) {
        current += char;
        statements.push(current.trim());
        current = '';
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
    let current = '';
    let parenDepth = 0;

    for (let i = 0; i < body.length; i++) {
      const char = body[i];

      if (char === '(') {
        parenDepth++;
        current += char;
      } else if (char === ')') {
        parenDepth--;
        current += char;
      } else if (char === ',' && parenDepth === 0) {
        parts.push(current.trim());
        current = '';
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
        const refColumn = fk.references.column.replace(/^`|`$/g, '');
        if (refTable) {
          const hasRefCol = refTable.columns.some(c => c.name === refColumn);
          if (!hasRefCol) {
            refTable.columns.push({
              name: refColumn,
              type: 'INTEGER',
            });
          }
        }
      }
    }
  }

  protected parseTableName(statement: string): string | null {
    const match = statement.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?[`"']?(\w+)[`"']?\s*\(([\s\S]*)\)/i);
    return match ? match[1] : null;
  }

  protected parseTableBody(tableName: string, tableBody: string, parseColumn: (colDef: string) => { name: string; type: string } | null): Table {
    const columns: Column[] = [];
    let primaryKey: string | null = null;
    const foreignKeyConstraints: ForeignKey[] = [];

    const bodyParts = this.splitIntoParts(tableBody);

    for (const part of bodyParts) {
      const trimmed = part.trim();

      if (/^PRIMARY\s+KEY\b/i.test(trimmed)) {
        const pkMatch = trimmed.match(/\(\s*(\w+)\s*\)/i);
        if (pkMatch) {
          primaryKey = pkMatch[1];
        }
      } else if (/\bFOREIGN\s+KEY\b/i.test(trimmed)) {
        const fkMatch = trimmed.match(/FOREIGN\s+KEY\s*\(\s*([^)]+)\s*\)\s*REFERENCES\s+[`"']?(\w+)[`"']?\s*\(\s*([^)]+)\s*\)/i);
        if (fkMatch) {
          foreignKeyConstraints.push({
            column: fkMatch[1].replace(/^`|`$/g, '').trim(),
            references: {
              table: fkMatch[2].replace(/^`|`$/g, '').trim(),
              column: fkMatch[3].replace(/^`|`$/g, '').trim(),
            },
          });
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
        const refMatch = trimmed.match(/REFERENCES\s+[`"']?(\w+)[`"']?\s*\(\s*([^)]+)\s*\)/i);
        if (refMatch) {
          fkInfo = {
            column: colName.replace(/^`|`$/g, ''),
            references: {
              table: refMatch[1].replace(/^`|`$/g, ''),
              column: refMatch[2].replace(/^`|`$/g, '').trim(),
            },
          };
        }

        columns.push({
          name: colName,
          type: colType,
        });

        if (fkInfo) {
          foreignKeyConstraints.push(fkInfo);
        }
      }
    }

    return new Table(tableName, columns, primaryKey, foreignKeyConstraints);
  }

  protected extractTableBody(statement: string): string | null {
    const match = statement.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?[`"']?(\w+)[`"']?\s*\(([\s\S]*)\)/i);
    return match ? match[2] : null;
  }
}
