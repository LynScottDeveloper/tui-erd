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
exports.DEFAULT_CONFIG = void 0;
exports.findConfigFile = findConfigFile;
exports.loadConfig = loadConfig;
exports.validateConfig = validateConfig;
exports.getConfigSchema = getConfigSchema;
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const os = __importStar(require("os"));
const DEFAULT_CONFIG = {
    maxWidth: 80,
    color: true,
    stats: false,
    theme: 'dark',
    layout: 'auto',
};
exports.DEFAULT_CONFIG = DEFAULT_CONFIG;
const CONFIG_FILENAME = '.tui-erd.config.json';
function findConfigFile() {
    const localPath = path.join(process.cwd(), CONFIG_FILENAME);
    if (fs.existsSync(localPath)) {
        return localPath;
    }
    const homePath = path.join(os.homedir(), CONFIG_FILENAME);
    if (fs.existsSync(homePath)) {
        return homePath;
    }
    return null;
}
function loadConfig(cliOverrides = {}) {
    const configFile = findConfigFile();
    let fileConfig = {};
    if (configFile) {
        try {
            const content = fs.readFileSync(configFile, 'utf-8');
            fileConfig = JSON.parse(content);
        }
        catch (err) {
            console.error(`Warning: Failed to parse config file: ${err.message}`);
        }
    }
    const validated = validateConfig(fileConfig);
    const result = { ...DEFAULT_CONFIG, ...validated };
    if (cliOverrides.maxWidth !== undefined) {
        result.maxWidth = cliOverrides.maxWidth;
    }
    if (cliOverrides.color !== undefined) {
        result.color = cliOverrides.color;
    }
    if (cliOverrides.stats !== undefined) {
        result.stats = cliOverrides.stats;
    }
    if (cliOverrides.theme !== undefined) {
        result.theme = cliOverrides.theme;
    }
    if (cliOverrides.layout !== undefined) {
        result.layout = cliOverrides.layout;
    }
    if (!['dark', 'light'].includes(result.theme)) {
        result.theme = 'dark';
    }
    if (typeof result.maxWidth !== 'number' || result.maxWidth < 40) {
        result.maxWidth = 80;
    }
    return result;
}
function validateConfig(config) {
    const validKeys = ['maxWidth', 'color', 'stats', 'theme', 'layout'];
    const result = {};
    for (const key of validKeys) {
        if (config[key] !== undefined) {
            result[key] = config[key];
        }
    }
    return result;
}
function getConfigSchema() {
    return {
        maxWidth: { type: 'number', default: 80 },
        color: { type: 'boolean', default: true },
        theme: { type: 'string', enum: ['dark', 'light'], default: 'dark' },
        layout: { type: 'string', default: 'auto' },
    };
}
//# sourceMappingURL=index.js.map