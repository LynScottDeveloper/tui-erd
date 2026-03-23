"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseSql = parseSql;
const types_1 = require("../types");
function parseSql(sqlContent) {
    const tables = [];
    const statements = extractStatements(sqlContent);
    for (const statement of statements) {
        const match = statement.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?[`"']?(\w+)[`"']?\s*\(([\s\S]*)\)/i);
        if (match) {
            const tableName = match[1];
            const tableBody = match[2];
            const table = parseTableBody(tableName, tableBody);
            tables.push(table);
        }
    }
    resolveForeignKeys(tables);
    return { tables };
}
function extractStatements(sqlContent) {
    const statements = [];
    let current = '';
    let parenDepth = 0;
    for (let i = 0; i < sqlContent.length; i++) {
        const char = sqlContent[i];
        if (char === '(') {
            parenDepth++;
            current += char;
        }
        else if (char === ')') {
            parenDepth--;
            current += char;
        }
        else if (char === ';' && parenDepth === 0) {
            current += char;
            statements.push(current.trim());
            current = '';
        }
        else {
            current += char;
        }
    }
    if (current.trim()) {
        statements.push(current.trim());
    }
    return statements;
}
function parseTableBody(tableName, tableBody) {
    const columns = [];
    let primaryKey = null;
    const foreignKeyConstraints = [];
    const bodyParts = splitIntoParts(tableBody);
    for (const part of bodyParts) {
        const trimmed = part.trim();
        if (/^PRIMARY\s+KEY\b/i.test(trimmed)) {
            const pkMatch = trimmed.match(/\(\s*(\w+)\s*\)/i);
            if (pkMatch) {
                primaryKey = pkMatch[1];
            }
        }
        else if (/^FOREIGN\s+KEY\b/i.test(trimmed)) {
            const fkMatch = trimmed.match(/FOREIGN\s+KEY\s*\(\s*([^)]+)\s*\)\s*REFERENCES\s+[`"']?(\w+)[`"']?\s*\(\s*([^)]+)\s*\)/i);
            if (fkMatch) {
                foreignKeyConstraints.push({
                    column: fkMatch[1].trim(),
                    references: {
                        table: fkMatch[2].trim(),
                        column: fkMatch[3].trim(),
                    },
                });
            }
        }
    }
    for (const part of bodyParts) {
        const trimmed = part.trim();
        if (/^PRIMARY\s+KEY\b/i.test(trimmed))
            continue;
        if (/^FOREIGN\s+KEY\b/i.test(trimmed))
            continue;
        if (/^(?:CONSTRAINT|CHECK|UNIQUE|INDEX|KEY)\b/i.test(trimmed))
            continue;
        if (!trimmed)
            continue;
        const colMatch = trimmed.match(/^[`"']?(\w+)[`"']?\s+(\w+(?:\s*\([^)]*\))?)/i);
        if (colMatch) {
            const colName = colMatch[1];
            let colType = colMatch[2].trim().replace(/\s+/g, ' ');
            if (!primaryKey && /PRIMARY\s+KEY\b/i.test(trimmed)) {
                primaryKey = colName;
            }
            let fkInfo = null;
            const refMatch = trimmed.match(/REFERENCES\s+[`"']?(\w+)[`"']?\s*\(\s*([^)]+)\s*\)/i);
            if (refMatch) {
                fkInfo = {
                    column: colName,
                    references: {
                        table: refMatch[1],
                        column: refMatch[2].trim(),
                    },
                };
            }
            columns.push({
                name: colName,
                type: colType.toUpperCase(),
            });
            if (fkInfo) {
                foreignKeyConstraints.push(fkInfo);
            }
        }
    }
    const foreignKeys = [...foreignKeyConstraints];
    return new types_1.Table(tableName, columns, primaryKey, foreignKeys);
}
function splitIntoParts(body) {
    const parts = [];
    let current = '';
    let parenDepth = 0;
    for (let i = 0; i < body.length; i++) {
        const char = body[i];
        if (char === '(') {
            parenDepth++;
            current += char;
        }
        else if (char === ')') {
            parenDepth--;
            current += char;
        }
        else if (char === ',' && parenDepth === 0) {
            parts.push(current.trim());
            current = '';
        }
        else {
            current += char;
        }
    }
    if (current.trim()) {
        parts.push(current.trim());
    }
    return parts;
}
function resolveForeignKeys(tables) {
    const tableMap = new Map();
    for (const table of tables) {
        tableMap.set(table.name.toLowerCase(), table);
    }
    for (const table of tables) {
        for (const fk of table.foreignKeys) {
            const refTableName = fk.references.table.toLowerCase();
            const refTable = tableMap.get(refTableName);
            if (refTable) {
                const hasRefCol = refTable.columns.some(c => c.name === fk.references.column);
                if (!hasRefCol) {
                    refTable.columns.push({
                        name: fk.references.column,
                        type: 'INTEGER',
                    });
                }
            }
        }
    }
}
//# sourceMappingURL=sql-parser.js.map