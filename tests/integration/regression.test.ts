import * as fs from 'fs';
import * as path from 'path';
import { parseSql } from '../../src/parser/sql-parser';
import { LayoutEngine } from '../../src/layout/layout-engine';
import { ERDRenderer } from '../../src/renderer/erd-renderer';
import { DatabaseType } from '../../src/parser/base-parser';

describe('Regression Tests', () => {
  const sampleDir = path.resolve(__dirname, '../../sample');
  const files = fs.readdirSync(sampleDir).filter(f => f.endsWith('.sql'));

  // Deterministic Math.random mock for optimization loop reproducibility
  const originalRandom = Math.random;
  beforeAll(() => {
    let seed = 1234567;
    Math.random = () => {
      // Linear Congruential Generator for deterministic "random" sequence
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
  });
  
  afterAll(() => {
    Math.random = originalRandom;
  });

  files.forEach(file => {
    test(`renders ${file} correctly`, () => {
      const dbType = file.split('-')[0] as DatabaseType;
      const sql = fs.readFileSync(path.join(sampleDir, file), 'utf-8');
      
      const ir = parseSql(sql, { dbType });
      
      const layoutEngine = new LayoutEngine({ maxWidth: 80 });
      // Use getBestLayout to test the optimization logic as well
      const { positions, grid } = layoutEngine.getBestLayout(ir.tables);
      
      const renderer = new ERDRenderer({
        color: false, // snapshots are cleaner without ANSI escape codes
        stats: true,
      });
      
      const output = renderer.render(ir.tables, positions, grid, { dbType });
      
      // We expect the output to match the stored snapshot
      // Run with 'npm test -- -u' if you intentionally changed the output logic
      expect(output).toMatchSnapshot();
    });
  });
});
