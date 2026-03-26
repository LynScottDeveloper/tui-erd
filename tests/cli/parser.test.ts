import { parseArgs, hasHelpFlag } from "../../src/cli/parser";

describe("CLI Parser", () => {
  const originalArgv = process.argv;

  beforeEach(() => {
    jest.resetModules();
    process.argv = [...originalArgv];
  });

  afterAll(() => {
    process.argv = originalArgv;
  });

  describe("parseArgs", () => {
    it("should parse required file option", () => {
      process.argv = ["node", "tui-erd", "-f", "test.sql"];
      const opts = parseArgs();
      expect(opts.file).toBe("test.sql");
    });

    it("should parse type option", () => {
      process.argv = ["node", "tui-erd", "-f", "test.sql", "-t", "postgres"];
      const opts = parseArgs();
      expect(opts.type).toBe("postgres");
    });

    it("should parse color option", () => {
      process.argv = ["node", "tui-erd", "-f", "test.sql", "-c", "off"];
      const opts = parseArgs();
      expect(opts.color).toBe("off");
    });

    it("should parse stats option", () => {
      process.argv = ["node", "tui-erd", "-f", "test.sql", "-s", "on"];
      const opts = parseArgs();
      expect(opts.stats).toBe("on");
    });

    it("should parse max-width option", () => {
      process.argv = ["node", "tui-erd", "-f", "test.sql", "--max-width", "100"];
      const opts = parseArgs();
      expect(opts.maxWidth).toBe("100");
    });

    it("should parse layout option", () => {
      process.argv = ["node", "tui-erd", "-f", "test.sql", "-l", "compact"];
      const opts = parseArgs();
      expect(opts.layout).toBe("compact");
    });

    it("should parse random option", () => {
      process.argv = ["node", "tui-erd", "-f", "test.sql", "-r", "off"];
      const opts = parseArgs();
      expect(opts.random).toBe("off");
    });

    it("should parse invert option", () => {
      process.argv = ["node", "tui-erd", "-f", "test.sql", "-i", "on"];
      const opts = parseArgs();
      expect(opts.invert).toBe("on");
    });

    it("should parse debug option", () => {
      process.argv = ["node", "tui-erd", "-f", "test.sql", "-d"];
      const opts = parseArgs();
      expect(opts.debug).toBe(true);
    });
  });

  describe("hasHelpFlag", () => {
    it("should return true for -h", () => {
      process.argv = ["node", "tui-erd", "-h"];
      expect(hasHelpFlag()).toBe(true);
    });

    it("should return true for --help", () => {
      process.argv = ["node", "tui-erd", "--help"];
      expect(hasHelpFlag()).toBe(true);
    });

    it("should return true for /?", () => {
      process.argv = ["node", "tui-erd", "/?"];
      expect(hasHelpFlag()).toBe(true);
    });

    it("should return false when no help flag is present", () => {
      process.argv = ["node", "tui-erd", "-f", "test.sql"];
      expect(hasHelpFlag()).toBe(false);
    });
  });
});
