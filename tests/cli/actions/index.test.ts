import { runActions, CliAction } from '../../../src/cli/actions';

describe('CLI Actions Index', () => {
  it('should run all provided actions', () => {
    const mockAction1: CliAction = {
      name: 'action1',
      execute: jest.fn(),
    };
    const mockAction2: CliAction = {
      name: 'action2',
      execute: jest.fn(),
    };
    
    const options = { file: 'test.sql', type: 'sqlite' } as any;
    runActions([mockAction1, mockAction2], options);
    
    expect(mockAction1.execute).toHaveBeenCalledWith(options);
    expect(mockAction2.execute).toHaveBeenCalledWith(options);
  });
});
