import { IR, Table, TypeDefinition, IndexDefinition } from '../../types';
import { SqlParser } from '../base-parser';

export class MysqlAdapter extends SqlParser {
  constructor() {
    super('mysql');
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
          const table = this.parseTableBody(tableName, tableBody, this.parseColumn.bind(this));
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
    const cleaned = this.removeBackticks(colDef);
    const colMatch = cleaned.match(/^(\w+)\s+(\w+(?:\s*\([^)]*\))?)/i);
    if (colMatch) {
      const colName = colMatch[1];
      let colType = colMatch[2].trim().replace(/\s+/g, ' ');
      colType = this.normalizeType(colType);
      return { name: colName, type: colType.toUpperCase() };
    }
    return null;
  }

  protected removeBackticks(str: string): string {
    return str.replace(/`/g, '');
  }

  protected normalizeType(colType: string): string {
    const upperType = colType.toUpperCase();
    
    if (upperType === 'INT') return 'INT';
    if (upperType === 'BIGINT') return 'BIGINT';
    if (upperType === 'SMALLINT') return 'SMALLINT';
    if (upperType === 'TINYINT') return 'TINYINT';
    if (upperType === 'MEDIUMINT') return 'MEDIUMINT';
    if (upperType === 'DECIMAL') return 'DECIMAL';
    if (upperType === 'FLOAT') return 'FLOAT';
    if (upperType === 'DOUBLE') return 'DOUBLE';
    if (upperType.startsWith('VARCHAR')) return upperType;
    if (upperType.startsWith('CHAR')) return upperType;
    if (upperType.startsWith('ENUM')) return upperType;
    if (upperType.startsWith('SET')) return upperType;
    if (upperType === 'TEXT' || upperType.startsWith('TINYTEXT') || upperType.startsWith('MEDIUMTEXT') || upperType.startsWith('LONGTEXT')) {
      return upperType;
    }
    
    return colType;
  }

  protected parseType(statement: string): TypeDefinition | null {
    const match = statement.match(/CREATE\s+(?:OR\s+REPLACE\s+)?TYPE\s+([`"'\w.]+)/i);
    if (match) {
      return {
        name: match[1].replace(/[`"']/g, ''),
        kind: 'UNKNOWN',
      };
    }
    return null;
  }
}
