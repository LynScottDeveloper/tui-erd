#!/usr/bin/env node

import { parseArgs, hasHelpFlag, helpAction, renderAction } from "./cli";

function main(): void {
  if (hasHelpFlag()) {
    helpAction.execute({} as never);
    return;
  }

  const options = parseArgs();
  renderAction.execute(options);
}

main();
