"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Table = void 0;
class Table {
    name;
    columns;
    primaryKey;
    foreignKeys;
    constructor(name, columns = [], primaryKey = null, foreignKeys = []) {
        this.name = name;
        this.columns = columns.map(c => c instanceof Table ? c : { name: c.name, type: c.type });
        this.primaryKey = primaryKey;
        this.foreignKeys = foreignKeys.map(fk => fk instanceof Table ? fk : { column: fk.column, references: fk.references });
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
exports.Table = Table;
//# sourceMappingURL=index.js.map