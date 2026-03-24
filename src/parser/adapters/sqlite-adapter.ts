import { IR, Table } from '../../types';
import { SqlParser } from '../base-parser';

export class SqliteAdapter extends SqlParser {
  constructor() {
    super('sqlite');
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
    const colMatch = colDef.match(/^[`"']?(\w+)[`"']?\s+(\w+(?:\s*\([^)]*\))?)/i);
    if (colMatch) {
      const colName = colMatch[1];
      let colType = colMatch[2].trim().replace(/\s+/g, ' ');
      return { name: colName, type: colType.toUpperCase() };
    }
    return null;
  }
}
