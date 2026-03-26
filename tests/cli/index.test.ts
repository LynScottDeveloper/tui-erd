import * as cli from "../../src/cli";

describe("CLI Index", () => {
  it("should export parseArgs", () => {
    expect(cli.parseArgs).toBeDefined();
    expect(typeof cli.parseArgs).toBe("function");
  });

  it("should export hasHelpFlag", () => {
    expect(cli.hasHelpFlag).toBeDefined();
    expect(typeof cli.hasHelpFlag).toBe("function");
  });

  it("should export helpAction", () => {
    expect(cli.helpAction).toBeDefined();
    expect(cli.helpAction.name).toBe("help");
  });

  it("should export renderAction", () => {
    expect(cli.renderAction).toBeDefined();
    expect(cli.renderAction.name).toBe("render");
  });
});
