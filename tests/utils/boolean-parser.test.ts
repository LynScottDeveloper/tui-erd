import { parseBooleanValue } from '../../src/utils/boolean-parser';

describe('boolean-parser', () => {
  describe('parseBooleanValue', () => {
    it('should return true for true boolean', () => {
      expect(parseBooleanValue(true)).toBe(true);
    });

    it('should return undefined for false boolean (based on current implementation)', () => {
      expect(parseBooleanValue(false)).toBe(undefined);
    });

    it('should return undefined for undefined', () => {
      expect(parseBooleanValue(undefined)).toBe(undefined);
    });

    it('should return true for "true" string', () => {
      expect(parseBooleanValue('true')).toBe(true);
      expect(parseBooleanValue('on')).toBe(true);
      expect(parseBooleanValue('yes')).toBe(true);
      expect(parseBooleanValue('1')).toBe(true);
    });

    it('should return false for "false" string', () => {
      expect(parseBooleanValue('false')).toBe(false);
      expect(parseBooleanValue('off')).toBe(false);
      expect(parseBooleanValue('no')).toBe(false);
      expect(parseBooleanValue('0')).toBe(false);
    });

    it('should return true for mixed-case "TRUE"', () => {
      expect(parseBooleanValue('TRUE')).toBe(true);
      expect(parseBooleanValue('On')).toBe(true);
    });

    it('should return undefined for invalid string', () => {
      expect(parseBooleanValue('maybe')).toBe(undefined);
      expect(parseBooleanValue('')).toBe(undefined);
    });
  });
});
