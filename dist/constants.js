"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.APP_DESCRIPTION = exports.APP_AUTHOR = exports.APP_VERSION = exports.APP_NAME = void 0;
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const PACKAGE_JSON_PATH = path.resolve(__dirname, "../package.json");
function loadPackageJson() {
    const fallback = {
        name: "tui-erd",
        version: "1.0.0",
        author: "Unknown",
        description: "Terminal ER Diagram Generator",
    };
    try {
        const content = fs.readFileSync(PACKAGE_JSON_PATH, "utf-8");
        const pkg = JSON.parse(content);
        return {
            name: pkg.name || fallback.name,
            version: pkg.version || fallback.version,
            author: pkg.author || fallback.author,
            description: pkg.description || fallback.description,
        };
    }
    catch {
        return fallback;
    }
}
const pkg = loadPackageJson();
exports.APP_NAME = pkg.name;
exports.APP_VERSION = pkg.version;
exports.APP_AUTHOR = pkg.author;
exports.APP_DESCRIPTION = pkg.description;
//# sourceMappingURL=constants.js.map