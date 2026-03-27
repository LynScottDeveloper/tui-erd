import { IR, Table, TypeDefinition, IndexDefinition } from '../../types';
import { SqlParser } from '../base-parser';

export class PostgresAdapter extends SqlParser {
  constructor() {
    super('postgres');
  }

  parse(sqlContent: string): IR {
    const tables: Table[] = [];
    const customTypes: TypeDefinition[] = [];
    const indexes: IndexDefinition[] = [];
    const statements = this.extractStatements(sqlContent);

    for (const statement of this.extractTypeStatements(statements)) {
      const parsedType = this.parseType(statement);
      if (parsedType) customTypes.push(parsedType);
    }

    for (const statement of this.extractIndexStatements(statements)) {
      const parsedIndex = this.parseIndex(statement);
      if (parsedIndex) indexes.push(parsedIndex);
    }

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
    this.resolveIndexes(tables, indexes);
    this.resolveCustomTypes(tables, customTypes);
    return { tables, customTypes, indexes };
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

  protected parseType(statement: string): TypeDefinition | null {
    const match = statement.match(/CREATE\s+TYPE\s+(?:IF\s+NOT\s+EXISTS\s+)?([`"'\w.]+)\s+AS\s+ENUM\s*\(([^)]+)\)/i);
    if (match) {
      return {
        name: this.removeSchemaPrefix(match[1].replace(/[`"']/g, '')),
        kind: 'ENUM',
        values: match[2].split(',').map(v => v.trim().replace(/^['"]|['"]$/g, '')),
      };
    }
    return null;
  }
}
