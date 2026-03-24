import { IR, Table } from '../../types';
import { SqlParser } from '../base-parser';

export class PostgresAdapter extends SqlParser {
  constructor() {
    super('postgres');
  }

  parse(sqlContent: string): IR {
    const tables: Table[] = [];
    const statements = this.extractStatements(sqlContent);

    for (const statement of statements) {
      const tableName = this.parseTableName(statement);
      if (tableName) {
        const tableBody = this.extractTableBody(statement);
        if (tableBody) {
          const cleanedBody = this.removeSchemaPrefix(tableBody);
          const cleanedName = this.removeSchemaPrefix(tableName);
          const table = this.parseTableBody(cleanedName, cleanedBody, this.parseColumn.bind(this));
          tables.push(table);
        }
      }
    }

    this.resolveForeignKeys(tables);
    return { tables };
  }

  protected parseColumn(colDef: string): { name: string; type: string } | null {
    const cleaned = this.removeSchemaPrefix(colDef);
    const colMatch = cleaned.match(/^(\w+)\s+(\w+(?:\s*\([^)]*\))?)/i);
    if (colMatch) {
      const colName = colMatch[1];
      let colType = colMatch[2].trim().replace(/\s+/g, ' ');
      colType = this.normalizeType(colType);
      return { name: colName, type: colType.toUpperCase() };
    }
    return null;
  }

  protected removeSchemaPrefix(str: string): string {
    return str.replace(/\b\w+\./g, '');
  }

  protected normalizeType(colType: string): string {
    const upperType = colType.toUpperCase();

    if (upperType === 'SERIAL') return 'INTEGER';
    if (upperType === 'BIGSERIAL') return 'BIGINT';
    if (upperType === 'SMALLSERIAL') return 'SMALLINT';
    if (upperType === 'UUID') return 'UUID';
    if (upperType === 'JSON') return 'JSON';
    if (upperType === 'JSONB') return 'JSONB';
    if (upperType.startsWith('TEXT[]')) return 'TEXT[]';
    if (upperType.startsWith('INTEGER[]')) return 'INTEGER[]';
    if (upperType.startsWith('VARCHAR')) return upperType;
    if (upperType.startsWith('CHAR')) return upperType;
    if (upperType.startsWith('NUMERIC') || upperType.startsWith('DECIMAL')) {
      return upperType;
    }
    if (upperType === 'INET' || upperType === 'CIDR' || upperType === 'MACADDR') {
      return upperType;
    }

    return colType;
  }
}
