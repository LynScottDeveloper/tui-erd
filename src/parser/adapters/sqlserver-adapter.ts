import { IR, Table } from '../../types';
import { SqlParser } from '../base-parser';

export class SqlserverAdapter extends SqlParser {
  constructor() {
    super('sqlserver');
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
    const colMatch = cleaned.match(/^(?:\[)?(\w+)(?:\])?\s+(\w+(?:\s*\([^)]*\))?)/i);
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

    if (upperType === 'INT' || upperType === 'BIGINT' || upperType === 'SMALLINT' || upperType === 'TINYINT' || upperType === 'BIT') {
      return upperType;
    }
    if (upperType.startsWith('DECIMAL') || upperType.startsWith('NUMERIC')) {
      return upperType;
    }
    if (upperType === 'MONEY' || upperType === 'SMALLMONEY') return upperType;
    if (upperType === 'FLOAT' || upperType === 'REAL') return upperType;
    if (upperType.startsWith('NVARCHAR')) return upperType;
    if (upperType.startsWith('NCHAR')) return upperType;
    if (upperType.startsWith('VARCHAR')) return upperType;
    if (upperType.startsWith('CHAR')) return upperType;
    if (upperType === 'TEXT' || upperType === 'NTEXT' || upperType === 'IMAGE') {
      return upperType;
    }
    if (upperType === 'DATETIME' || upperType === 'DATETIME2' || upperType === 'DATETIMEOFFSET' ||
        upperType === 'DATE' || upperType === 'TIME' || upperType === 'SMALLDATETIME') {
      return upperType;
    }
    if (upperType === 'UNIQUEIDENTIFIER') return upperType;

    return colType;
  }
}
