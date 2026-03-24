#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cli_1 = require("./cli");
function main() {
    if ((0, cli_1.hasHelpFlag)()) {
        cli_1.helpAction.execute({});
        return;
    }
    const options = (0, cli_1.parseArgs)();
    cli_1.renderAction.execute(options);
}
main();
//# sourceMappingURL=index.js.map