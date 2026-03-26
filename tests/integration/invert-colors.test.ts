import { LayoutEngine } from "../../src/layout/layout-engine";
import { ERDRenderer } from "../../src/renderer/erd-renderer";
import { Table } from "../../src/types";
import { loadConfig } from "../../src/config";

const BG_WHITE = "\x1b[47m";
const FG_BLACK = "\x1b[30m";
const PK_FG = "\x1b[38;5;82m";
const FK_FG = "\x1b[38;5;75m";
const RESET = "\x1b[0m";

function createSimpleSchema(): Table[] {
  const users = new Table(
    "users",
    [
      { name: "id", type: "INTEGER" },
      { name: "name", type: "VARCHAR(50)" },
    ],
    "id",
  );

  const posts = new Table(
    "posts",
    [
      { name: "id", type: "INTEGER" },
      { name: "user_id", type: "INTEGER" },
      { name: "title", type: "VARCHAR(200)" },
    ],
    "id",
    [{ column: "user_id", references: { table: "users", column: "id" } }],
  );

  return [users, posts];
}

function renderSchema(
  tables: Table[],
  options: { invert?: boolean; color?: boolean },
) {
  const layoutEngine = new LayoutEngine({ maxWidth: 80, random: false });
  const { positions, grid } = layoutEngine.layout(tables);
  const renderer = new ERDRenderer({
    color: options.color !== false,
    invert: options.invert === true,
  });
  return renderer.render(tables, positions, grid);
}

describe("Invert Colors (Light Theme)", () => {
  describe("Default (invert=false)", () => {
    test("renders without white background ANSI codes", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: false,
        color: true,
      });
      expect(output).not.toContain(BG_WHITE);
    });

    test("renders PK markers with green color", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: false,
        color: true,
      });
      expect(output).toContain(PK_FG + "* " + RESET);
    });

    test("renders FK markers with blue color", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: false,
        color: true,
      });
      expect(output).toContain(FK_FG + "(FK)" + RESET);
    });
  });

  describe("Invert enabled (invert=true)", () => {
    test("renders table content with white background", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: true,
        color: true,
      });
      expect(output).toContain(BG_WHITE);
    });

    test("renders table borders with white bg and black text", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: true,
        color: true,
      });
      // Table border chars like +, -, | should have white bg + black fg
      expect(output).toContain(BG_WHITE + FG_BLACK + "+" + RESET);
      expect(output).toContain(BG_WHITE + FG_BLACK + "-" + RESET);
      expect(output).toContain(BG_WHITE + FG_BLACK + "|" + RESET);
    });

    test("renders PK markers with white bg and green color", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: true,
        color: true,
      });
      expect(output).toContain(BG_WHITE + PK_FG + "*" + RESET);
    });

    test("renders FK markers with white bg and blue color", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: true,
        color: true,
      });
      expect(output).toContain(BG_WHITE + FK_FG + "(" + RESET);
      expect(output).toContain(BG_WHITE + FK_FG + "F" + RESET);
      expect(output).toContain(BG_WHITE + FK_FG + "K" + RESET);
      expect(output).toContain(BG_WHITE + FK_FG + ")" + RESET);
    });

    test("relationship lines do NOT have white background", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: true,
        color: true,
      });
      // Relationship line colors should not include BG_WHITE
      // They use their own colors from REL_COLORS array
      const lines = output.split("\n");
      for (const line of lines) {
        // Find relationship line segments (colored non-table chars)
        const relSegments = line.match(/\x1b\[38;5;\d+m[-|+*<>]\x1b\[0m/g);
        if (relSegments) {
          for (const seg of relSegments) {
            expect(seg).not.toContain(BG_WHITE);
          }
        }
      }
    });
  });

  describe("Color disabled", () => {
    test("invert=true color=false still inverts table background", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: true,
        color: false,
      });
      // Tables should still have white bg + black text
      expect(output).toContain(BG_WHITE + FG_BLACK + "+" + RESET);
      expect(output).toContain(BG_WHITE + FG_BLACK + "-" + RESET);
      expect(output).toContain(BG_WHITE + FG_BLACK + "|" + RESET);
    });

    test("invert=true color=false has no colored PK/FK highlights", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: true,
        color: false,
      });
      // PK/FK should NOT have green/blue foreground colors
      expect(output).not.toContain(PK_FG);
      expect(output).not.toContain(FK_FG);
    });

    test("invert=true color=false has no colored relationship lines", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: true,
        color: false,
      });
      // No relationship line color codes (38;5;NNN patterns outside of table area)
      const relColorPattern = /\x1b\[38;5;\d+m[-|+*<>]/;
      expect(relColorPattern.test(output)).toBe(false);
    });

    test("no ANSI codes in default dark mode with color off", () => {
      const output = renderSchema(createSimpleSchema(), {
        invert: false,
        color: false,
      });
      expect(output).not.toContain("\x1b[");
    });
  });

  describe("Config integration", () => {
    test("config defaults invert to false", () => {
      const config = loadConfig({});
      expect(config.invert).toBe(false);
    });

    test("config accepts invert override", () => {
      const config = loadConfig({ invert: true });
      expect(config.invert).toBe(true);
    });
  });
});
