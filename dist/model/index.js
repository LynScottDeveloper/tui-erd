"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Table = void 0;
exports.createTableIR = createTableIR;
exports.validateIR = validateIR;
const types_1 = require("../types");
Object.defineProperty(exports, "Table", { enumerable: true, get: function () { return types_1.Table; } });
function createTableIR(name, columns, primaryKey, foreignKeys) {
    return new types_1.Table(name, columns, primaryKey, foreignKeys);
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
//# sourceMappingURL=index.js.map