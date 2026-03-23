import { loadConfig, validateConfig, DEFAULT_CONFIG } from '../src/config';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

describe('Config Loader', () => {
  const originalCwd = process.cwd();
  const originalHome = os.homedir();
  let tempDir: string;

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tui-erd-test-'));
  });

  afterEach(() => {
    process.chdir(originalCwd);
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  test('returns default values when no config file exists', () => {
    process.chdir(tempDir);
    
    const config = loadConfig({});
    
    expect(config.maxWidth).toBe(DEFAULT_CONFIG.maxWidth);
    expect(config.color).toBe(DEFAULT_CONFIG.color);
    expect(config.theme).toBe(DEFAULT_CONFIG.theme);
    expect(config.layout).toBe(DEFAULT_CONFIG.layout);
  });

  test('loads config from local directory', () => {
    process.chdir(tempDir);
    const configPath = path.join(tempDir, '.tui-erd.config.json');
    fs.writeFileSync(configPath, JSON.stringify({
      maxWidth: 120,
      color: false,
      theme: 'light'
    }));
    
    const config = loadConfig({});
    
    expect(config.maxWidth).toBe(120);
    expect(config.color).toBe(false);
    expect(config.theme).toBe('light');
  });

  test('CLI overrides config file values', () => {
    process.chdir(tempDir);
    const configPath = path.join(tempDir, '.tui-erd.config.json');
    fs.writeFileSync(configPath, JSON.stringify({
      maxWidth: 120,
      color: false
    }));
    
    const config = loadConfig({
      maxWidth: 100,
      color: true
    });
    
    expect(config.maxWidth).toBe(100);
    expect(config.color).toBe(true);
  });

  test('ignores invalid config properties', () => {
    process.chdir(tempDir);
    const configPath = path.join(tempDir, '.tui-erd.config.json');
    fs.writeFileSync(configPath, JSON.stringify({
      maxWidth: 120,
      invalidProp: 'should be ignored',
      theme: 'light'
    }));
    
    const config = loadConfig({});
    
    expect(config.maxWidth).toBe(120);
    expect(config.theme).toBe('light');
    expect((config as Record<string, unknown>).invalidProp).toBeUndefined();
  });

  test('uses default theme if invalid theme specified', () => {
    process.chdir(tempDir);
    const configPath = path.join(tempDir, '.tui-erd.config.json');
    fs.writeFileSync(configPath, JSON.stringify({
      theme: 'invalid-theme'
    }));
    
    const config = loadConfig({});
    
    expect(config.theme).toBe('dark');
  });

  test('defaults maxWidth to 80 if invalid value', () => {
    process.chdir(tempDir);
    const configPath = path.join(tempDir, '.tui-erd.config.json');
    fs.writeFileSync(configPath, JSON.stringify({
      maxWidth: 'not-a-number'
    }));
    
    const config = loadConfig({});
    
    expect(config.maxWidth).toBe(80);
  });
});

describe('validateConfig', () => {
  test('returns only valid keys', () => {
    const input = {
      maxWidth: 100,
      color: false,
      invalid: 'value',
      theme: 'light'
    };
    
    const result = validateConfig(input);
    
    expect(Object.keys(result)).toHaveLength(3);
    expect(result.maxWidth).toBe(100);
    expect(result.color).toBe(false);
    expect(result.theme).toBe('light');
    expect((result as Record<string, unknown>).invalid).toBeUndefined();
  });

  test('handles empty input', () => {
    const result = validateConfig({});
    
    expect(result).toEqual({});
  });
});