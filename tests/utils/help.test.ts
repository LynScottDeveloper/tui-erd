import { showHelp } from '../../src/utils/help';

describe('help utility', () => {
  it('should call console.log with help message', () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    showHelp();
    expect(consoleSpy).toHaveBeenCalled();
    const helpMessage = consoleSpy.mock.calls[0][0];
    expect(helpMessage).toContain('Usage: tui-erd [options]');
    expect(helpMessage).toContain('Options:');
    consoleSpy.mockRestore();
  });
});
