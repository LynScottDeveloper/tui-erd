import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';
import { Config } from '../types';

const DEFAULT_CONFIG: Config = {
  maxWidth: 80,
  color: true,
  stats: false,
  theme: 'dark',
  layout: 'spaced',
  debug: false,
};

const CONFIG_FILENAME = '.tui-erd.config.json';

export function findConfigFile(): string | null {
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

export function loadConfig(cliOverrides: Partial<Config> = {}): Config {
  const configFile = findConfigFile();
  let fileConfig: Partial<Config> = {};

  if (configFile) {
    try {
      const content = fs.readFileSync(configFile, 'utf-8');
      fileConfig = JSON.parse(content);
    } catch (err) {
      console.error(`Warning: Failed to parse config file: ${(err as Error).message}`);
    }
  }

  const validated = validateConfig(fileConfig);
  const result: Config = { ...DEFAULT_CONFIG, ...validated };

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
    result.layout = cliOverrides.layout as 'spaced' | 'compact';
  }
  if (cliOverrides.debug !== undefined) {
    result.debug = cliOverrides.debug;
  }

  if (!['dark', 'light'].includes(result.theme)) {
    result.theme = 'dark';
  }
  if (typeof result.maxWidth !== 'number' || result.maxWidth < 40) {
    result.maxWidth = 80;
  }

  return result;
}

export function validateConfig(config: Partial<Config>): Partial<Config> {
  const validKeys: (keyof Config)[] = ['maxWidth', 'color', 'stats', 'theme', 'layout', 'debug'];
  const result: Partial<Config> = {};

  for (const key of validKeys) {
    if (config[key] !== undefined) {
      (result as Record<string, unknown>)[key] = config[key];
    }
  }

  return result;
}

export interface ConfigSchema {
  maxWidth: { type: string; default: number };
  color: { type: string; default: boolean };
  theme: { type: string; enum: string[]; default: string };
  layout: { type: string; default: string };
}

export function getConfigSchema(): ConfigSchema {
  return {
    maxWidth: { type: 'number', default: 80 },
    color: { type: 'boolean', default: true },
    theme: { type: 'string', enum: ['dark', 'light'], default: 'dark' },
    layout: { type: 'string', default: 'auto' },
  };
}

export { DEFAULT_CONFIG };