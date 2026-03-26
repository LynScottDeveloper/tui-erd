import * as fs from "fs";
import { renderAction } from "../../../src/cli/actions/render-action";
import { loadConfig } from "../../../src/config";
import { parseSql } from "../../../src/parser/sql-parser";
import { validateIR } from "../../../src/model";

jest.mock("fs");
jest.mock("../../../src/config");
jest.mock("../../../src/parser/sql-parser");
jest.mock("../../../src/model");
jest.mock("../../../src/layout/layout-engine");
jest.mock("../../../src/renderer/erd-renderer");

describe("renderAction", () => {
  let exitSpy: jest.SpyInstance;
  let consoleSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    exitSpy = jest.spyOn(process, "exit").mockImplementation((code) => {
      throw new Error(`Process.exit(${code})`);
    });
    consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});
    jest.spyOn(console, "log").mockImplementation(() => {});
    (loadConfig as jest.Mock).mockReturnValue({
      maxWidth: 80,
      color: true,
      layout: "spaced",
    });
  });

  afterEach(() => {
    exitSpy.mockRestore();
    consoleSpy.mockRestore();
  });

  it("should exit with error if file does not exist", () => {
    (fs.existsSync as jest.Mock).mockReturnValue(false);
    expect(() => {
      renderAction.execute({ file: "nonexistent.sql", type: "sqlite" } as any);
    }).toThrow("Process.exit(1)");
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("File not found"),
    );
  });

  it("should exit with error for unsupported database type", () => {
    (fs.existsSync as jest.Mock).mockReturnValue(true);
    expect(() => {
      renderAction.execute({ file: "test.sql", type: "invalid-db" } as any);
    }).toThrow("Process.exit(1)");
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("Unsupported database type"),
    );
  });

  it("should call parser, layout engine and renderer for valid inputs", () => {
    (fs.existsSync as jest.Mock).mockReturnValue(true);
    (fs.readFileSync as jest.Mock).mockReturnValue(
      "CREATE TABLE users (id INT);",
    );
    (loadConfig as jest.Mock).mockReturnValue({ maxWidth: 80, color: true });
    // Mock parser to return a table with valid structure
    (parseSql as jest.Mock).mockReturnValue({
      tables: [
        {
          name: "users",
          columns: [{ name: "id", type: "INT" }],
          primaryKey: null,
          foreignKeys: [],
        },
      ],
    });
    (validateIR as jest.Mock).mockReturnValue(true);

    // Since we mocked the constructors of LayoutEngine and ERDRenderer,
    // we need to make sure their methods return something valid
    const { LayoutEngine } = require("../../../src/layout/layout-engine");
    const { ERDRenderer } = require("../../../src/renderer/erd-renderer");

    LayoutEngine.prototype.getBestLayout.mockReturnValue({
      positions: new Map(),
      grid: {},
    });
    ERDRenderer.prototype.render.mockReturnValue("rendered-output");

    renderAction.execute({
      file: "test.sql",
      type: "sqlite",
      color: "on",
    } as any);

    expect(parseSql).toHaveBeenCalled();
    expect(validateIR).toHaveBeenCalled();
    expect(ERDRenderer.prototype.render).toHaveBeenCalled();
    expect(console.log).toHaveBeenCalledWith("rendered-output");
  });

  it("should show helpful message when no tables found in schema", () => {
    (fs.existsSync as jest.Mock).mockReturnValue(true);
    (fs.readFileSync as jest.Mock).mockReturnValue("SELECT * FROM users;");
    (parseSql as jest.Mock).mockReturnValue({ tables: [] });
    (validateIR as jest.Mock).mockReturnValue(true);

    const logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    renderAction.execute({ file: "test.sql", type: "sqlite" } as any);

    expect(logSpy).toHaveBeenCalledWith("No tables found in schema.");
    logSpy.mockRestore();
  });

  it("should exit with error if schema validation fails", () => {
    (fs.existsSync as jest.Mock).mockReturnValue(true);
    (fs.readFileSync as jest.Mock).mockReturnValue(
      "CREATE TABLE users (id INT);",
    );
    (parseSql as jest.Mock).mockReturnValue({ tables: [{ name: "users" }] });
    (validateIR as jest.Mock).mockImplementation(() => {
      throw new Error("Missing columns");
    });

    expect(() => {
      renderAction.execute({ file: "test.sql", type: "sqlite" } as any);
    }).toThrow("Process.exit(1)");
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("Schema validation failed"),
    );
  });
});
