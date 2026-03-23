"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FALSE_VALUES = exports.TRUE_VALUES = void 0;
exports.parseBooleanValue = parseBooleanValue;
const TRUE_VALUES = ['on', 'true', 'yes', '1'];
exports.TRUE_VALUES = TRUE_VALUES;
const FALSE_VALUES = ['off', 'false', 'no', '0'];
exports.FALSE_VALUES = FALSE_VALUES;
function parseBooleanValue(value) {
    if (value === true) {
        return true;
    }
    if (value === false || value === undefined) {
        return undefined;
    }
    if (typeof value === 'string') {
        const normalized = value.toLowerCase().trim();
        if (TRUE_VALUES.includes(normalized)) {
            return true;
        }
        if (FALSE_VALUES.includes(normalized)) {
            return false;
        }
    }
    return undefined;
}
//# sourceMappingURL=boolean-parser.js.map