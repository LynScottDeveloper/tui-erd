"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runActions = runActions;
function runActions(actions, options) {
    for (const action of actions) {
        action.execute(options);
    }
}
//# sourceMappingURL=index.js.map