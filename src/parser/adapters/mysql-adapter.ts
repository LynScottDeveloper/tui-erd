import { IR, Table } from '../../types';
import { SqlParser } from '../base-parser';

export class MysqlAdapter extends SqlParser {
  constructor() {
    super('mysql');
  }

  parse(sqlContent: string): IR {
    const tables: Table[] = [];
    const statements = this.extractStatements(sqlContent);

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
    return { tables };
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
}
