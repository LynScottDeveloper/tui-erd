"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.helpAction = void 0;
const help_1 = require("../../utils/help");
exports.helpAction = {
    name: "help",
    execute(opts) {
        (0, help_1.showHelp)();
    },
};
//# sourceMappingURL=help-action.js.map