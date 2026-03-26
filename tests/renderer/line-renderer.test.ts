import { LineRenderer } from '../../src/renderer/line-renderer';
import { Table, TableData, Grid } from '../../src/types';

describe('LineRenderer', () => {
  let charGrid: string[][];
  let tableBounds: Set<string>;
  let tableData: TableData[];
  let lineRenderer: LineRenderer;

  beforeEach(() => {
    charGrid = Array.from({ length: 20 }, () => new Array(50).fill(' '));
    tableBounds = new Set();
    tableData = [];
    lineRenderer = new LineRenderer(charGrid, tableBounds, tableData);
  });

  describe('place', () => {
    it('should place character on grid and mark as occupied', () => {
      // Accessing private method for testing
      (lineRenderer as any).place(5, 5, '-');
      expect(charGrid[5][5]).toBe('-');
      expect(lineRenderer.getRelationshipMap().has('5,5')).toBe(true);
    });

    it('should not overwrite table bounds', () => {
      tableBounds.add('5,5');
      (lineRenderer as any).place(5, 5, '-');
      expect(charGrid[5][5]).toBe(' ');
    });
  });

  describe('drawHorizontalSegment', () => {
    it('should draw a horizontal line', () => {
      (lineRenderer as any).drawHorizontalSegment(5, 10, 5);
      for (let x = 5; x <= 10; x++) {
        expect(charGrid[5][x]).toBe('-');
      }
    });
  });

  describe('drawVerticalSegment', () => {
    it('should draw a vertical line', () => {
      (lineRenderer as any).drawVerticalSegment(5, 10, 5);
      for (let y = 5; y <= 10; y++) {
        expect(charGrid[y][5]).toBe('|');
      }
    });
  });

  describe('drawLine', () => {
    it('should draw a line between two points (fallback mode)', () => {
      const sourceTd: TableData = {
        table: new Table('users', [], 'id'),
        pos: { x: 0, y: 0, width: 10, height: 5, gridCol: 0, gridRow: 0 },
        lines: [], width: 10, height: 5, renderedWidth: 12, pkPositions: [], fkPositions: []
      };
      const targetTd: TableData = {
        table: new Table('posts', [], 'id'),
        pos: { x: 20, y: 10, width: 10, height: 5, gridCol: 2, gridRow: 0 },
        lines: [], width: 10, height: 5, renderedWidth: 12, pkPositions: [], fkPositions: []
      };

      lineRenderer.drawLine(
        { x: 12, y: 2, side: 'right' },
        { x: 20, y: 12, side: 'left' },
        'user_id',
        'right',
        sourceTd,
        targetTd,
        {}
      );

      // Check if some segments are drawn
      expect(lineRenderer.getRelationshipMap().size).toBeGreaterThan(0);
      // Should have at least one marker
      const output = charGrid.map(row => row.join('')).join('\n');
      expect(output).toMatch(/[*><]/);
    });
  });
});
