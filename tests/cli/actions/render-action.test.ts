import * as fs from 'fs';
import { renderAction } from '../../../src/cli/actions/render-action';
import { loadConfig } from '../../../src/config';
import { parseSql } from '../../../src/parser/sql-parser';

jest.mock('fs');
jest.mock('../../../src/config');
jest.mock('../../../src/parser/sql-parser');
jest.mock('../../../src/layout/layout-engine');
jest.mock('../../../src/renderer/erd-renderer');

describe('renderAction', () => {
  let exitSpy: jest.SpyInstance;
  let consoleSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    exitSpy = jest.spyOn(process, 'exit').mockImplementation((code) => {
      throw new Error(`Process.exit(${code})`);
    });
    consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(console, 'log').mockImplementation(() => {});
    (loadConfig as jest.Mock).mockReturnValue({ maxWidth: 80, color: true, layout: 'spaced' });
  });

  afterEach(() => {
    exitSpy.mockRestore();
    consoleSpy.mockRestore();
  });

  it('should exit with error if file does not exist', () => {
    (fs.existsSync as jest.Mock).mockReturnValue(false);
    expect(() => {
      renderAction.execute({ file: 'nonexistent.sql', type: 'sqlite' } as any);
    }).toThrow('Process.exit(1)');
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('File not found'));
  });

  it('should exit with error for unsupported database type', () => {
    (fs.existsSync as jest.Mock).mockReturnValue(true);
    expect(() => {
      renderAction.execute({ file: 'test.sql', type: 'invalid-db' } as any);
    }).toThrow('Process.exit(1)');
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Unsupported database type'));
  });

  it('should call parser, layout engine and renderer for valid inputs', () => {
    (fs.existsSync as jest.Mock).mockReturnValue(true);
    (fs.readFileSync as jest.Mock).mockReturnValue('CREATE TABLE users (id INT);');
    (loadConfig as jest.Mock).mockReturnValue({ maxWidth: 80, color: true });
    (parseSql as jest.Mock).mockReturnValue({ tables: [] });

    // Since we mocked the constructors of LayoutEngine and ERDRenderer, 
    // we need to make sure their methods return something valid
    const { LayoutEngine } = require('../../../src/layout/layout-engine');
    const { ERDRenderer } = require('../../../src/renderer/erd-renderer');
    
    LayoutEngine.prototype.getBestLayout.mockReturnValue({ positions: new Map(), grid: {} });
    ERDRenderer.prototype.render.mockReturnValue('rendered-output');

    renderAction.execute({ file: 'test.sql', type: 'sqlite', color: 'on' } as any);

    expect(parseSql).toHaveBeenCalled();
    expect(ERDRenderer.prototype.render).toHaveBeenCalled();
    expect(console.log).toHaveBeenCalledWith('rendered-output');
  });
});
