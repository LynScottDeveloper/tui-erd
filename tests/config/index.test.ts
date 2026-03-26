import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { findConfigFile, loadConfig, validateConfig, getConfigSchema } from "../../src/config";

jest.mock("fs");
jest.mock("os");

describe("Config", () => {
  const originalCwd = process.cwd();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("findConfigFile", () => {
    it("should return local config path if it exists", () => {
      (fs.existsSync as jest.Mock).mockImplementation((p: string) => p.includes(originalCwd));
      const configPath = findConfigFile();
      expect(configPath).toContain(originalCwd);
      expect(configPath).toContain(".tui-erd.config.json");
    });

    it("should return home config path if local doesn't exist but home does", () => {
      const homeDir = "/home/user";
      (os.homedir as jest.Mock).mockReturnValue(homeDir);
      (fs.existsSync as jest.Mock).mockImplementation((p: string) => p.includes(homeDir));
      
      const configPath = findConfigFile();
      expect(configPath).toContain(homeDir);
      expect(configPath).toContain(".tui-erd.config.json");
    });

    it("should return null if no config file exists", () => {
      (fs.existsSync as jest.Mock).mockReturnValue(false);
      const configPath = findConfigFile();
      expect(configPath).toBeNull();
    });
  });

  describe("loadConfig", () => {
    it("should return default config when no file exists and no overrides", () => {
      (fs.existsSync as jest.Mock).mockReturnValue(false);
      const config = loadConfig();
      expect(config.maxWidth).toBe(80);
      expect(config.color).toBe(true);
      expect(config.layout).toBe("spaced");
    });

    it("should load and parse config file", () => {
      (fs.existsSync as jest.Mock).mockReturnValue(true);
      (fs.readFileSync as jest.Mock).mockReturnValue(JSON.stringify({ maxWidth: 120, color: false }));
      
      const config = loadConfig();
      expect(config.maxWidth).toBe(120);
      expect(config.color).toBe(false);
    });

    it("should apply CLI overrides over file config", () => {
      (fs.existsSync as jest.Mock).mockReturnValue(true);
      (fs.readFileSync as jest.Mock).mockReturnValue(JSON.stringify({ maxWidth: 120, color: false }));
      
      const config = loadConfig({ maxWidth: 100, color: true });
      expect(config.maxWidth).toBe(100);
      expect(config.color).toBe(true);
    });

    it("should reset maxWidth to 80 if invalid value provided", () => {
      const config = loadConfig({ maxWidth: 10 });
      expect(config.maxWidth).toBe(80);
    });
    
    it("should handle JSON parse errors gracefully", () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      (fs.existsSync as jest.Mock).mockReturnValue(true);
      (fs.readFileSync as jest.Mock).mockReturnValue("invalid json");
      
      const config = loadConfig();
      expect(config.maxWidth).toBe(80); // Default
      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
    });
  });

  describe("validateConfig", () => {
    it("should keep only valid keys", () => {
      const config = validateConfig({ maxWidth: 100, invalidKey: "value" } as any);
      expect(config).toHaveProperty("maxWidth");
      expect(config).not.toHaveProperty("invalidKey");
    });
  });

  describe("getConfigSchema", () => {
    it("should return the correct schema", () => {
      const schema = getConfigSchema();
      expect(schema.maxWidth.type).toBe("number");
      expect(schema.color.type).toBe("boolean");
      expect(schema.layout.type).toBe("string");
    });
  });
});
