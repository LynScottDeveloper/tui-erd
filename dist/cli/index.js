"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderAction = exports.helpAction = exports.runActions = exports.hasHelpFlag = exports.parseArgs = void 0;
var parser_1 = require("./parser");
Object.defineProperty(exports, "parseArgs", { enumerable: true, get: function () { return parser_1.parseArgs; } });
Object.defineProperty(exports, "hasHelpFlag", { enumerable: true, get: function () { return parser_1.hasHelpFlag; } });
var actions_1 = require("./actions");
Object.defineProperty(exports, "runActions", { enumerable: true, get: function () { return actions_1.runActions; } });
var help_action_1 = require("./actions/help-action");
Object.defineProperty(exports, "helpAction", { enumerable: true, get: function () { return help_action_1.helpAction; } });
var render_action_1 = require("./actions/render-action");
Object.defineProperty(exports, "renderAction", { enumerable: true, get: function () { return render_action_1.renderAction; } });
//# sourceMappingURL=index.js.map