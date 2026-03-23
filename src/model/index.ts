import { Table, IR } from '../types';

export { Table };

export function createTableIR(
  name: string,
  columns: { name: string; type: string }[],
  primaryKey: string | null,
  foreignKeys: { column: string; references: { table: string; column: string } }[]
): Table {
  return new Table(name, columns, primaryKey, foreignKeys);
}

export function validateIR(ir: IR): boolean {
  if (!ir || !Array.isArray(ir.tables)) {
    throw new Error('Invalid IR: missing tables array');
  }

  for (const table of ir.tables) {
    if (!table.name || typeof table.name !== 'string') {
      throw new Error('Invalid IR: table missing name');
    }
    if (!Array.isArray(table.columns)) {
      throw new Error(`Invalid IR: table ${table.name} missing columns array`);
    }
    for (const col of table.columns) {
      if (!col.name || !col.type) {
        throw new Error(`Invalid IR: column missing name or type in table ${table.name}`);
      }
    }
  }

  return true;
}