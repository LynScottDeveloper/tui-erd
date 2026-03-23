const path = require('path');
const fs = require('fs');
const os = require('os');

const DEFAULT_CONFIG = {
  maxWidth: 80,
  color: true,
  stats: false,
  theme: 'dark',
  layout: 'auto',
};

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
    } catch (err) {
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

module.exports = {
  loadConfig,
  findConfigFile,
  validateConfig,
  getConfigSchema,
  DEFAULT_CONFIG,
};
