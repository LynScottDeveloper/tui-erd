class Column {
  constructor(name, type) {
    this.name = name;
    this.type = type;
  }
}

class ForeignKey {
  constructor(column, references) {
    this.column = column;
    this.references = {
      table: references.table,
      column: references.column,
    };
  }
}

class Table {
  constructor(name, columns = [], primaryKey = null, foreignKeys = []) {
    this.name = name;
    this.columns = columns.map(c => 
      c instanceof Column ? c : new Column(c.name, c.type)
    );
    this.primaryKey = primaryKey;
    this.foreignKeys = foreignKeys.map(fk => 
      fk instanceof ForeignKey ? fk : new ForeignKey(fk.column, fk.references)
    );
  }

  getColumn(name) {
    return this.columns.find(c => c.name === name);
  }

  getForeignKeyForColumn(columnName) {
    return this.foreignKeys.find(fk => fk.column === columnName);
  }

  getReferencedTable() {
    return [...new Set(this.foreignKeys.map(fk => fk.references.table))];
  }

  getReferencedBy() {
    return [...new Set(this.foreignKeys.map(fk => fk.references.table))];
  }
}

function createTableIR(name, columns, primaryKey, foreignKeys) {
  return new Table(name, columns, primaryKey, foreignKeys);
}

function validateIR(ir) {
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

module.exports = {
  Column,
  ForeignKey,
  Table,
  createTableIR,
  validateIR,
};
