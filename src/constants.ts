import * as path from "path";
import * as fs from "fs";

const PACKAGE_JSON_PATH = path.resolve(__dirname, "../package.json");

interface PackageJson {
  name: string;
  version: string;
  author: string;
  description: string;
}

function loadPackageJson(): PackageJson {
  const fallback: PackageJson = {
    name: "tui-erd",
    version: "1.0.0",
    author: "Unknown",
    description: "Terminal ER Diagram Generator",
  };

  try {
    const content = fs.readFileSync(PACKAGE_JSON_PATH, "utf-8");
    const pkg = JSON.parse(content) as PackageJson;
    return {
      name: pkg.name || fallback.name,
      version: pkg.version || fallback.version,
      author: pkg.author || fallback.author,
      description: pkg.description || fallback.description,
    };
  } catch {
    return fallback;
  }
}

const pkg = loadPackageJson();

export const APP_NAME = pkg.name;
export const APP_VERSION = pkg.version;
export const APP_AUTHOR = pkg.author;
export const APP_DESCRIPTION = pkg.description;
export const DEFAULT_MAX_COLUMNS = 3;
