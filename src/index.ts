#!/usr/bin/env node

import { parseArgs, hasHelpFlag, hasVersionFlag, helpAction, renderAction } from "./cli";
import { APP_VERSION } from "./constants";

function main(): void {
  if (hasVersionFlag()) {
    console.log(APP_VERSION);
    return;
  }

  if (hasHelpFlag()) {
    helpAction.execute({} as never);
    return;
  }

  const options = parseArgs();
  renderAction.execute(options);
}

main();
