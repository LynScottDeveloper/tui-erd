import { helpAction } from '../../../src/cli/actions/help-action';
import { showHelp } from '../../../src/utils/help';

jest.mock('../../../src/utils/help');

describe('helpAction', () => {
  it('should call showHelp when executed', () => {
    helpAction.execute({} as any);
    expect(showHelp).toHaveBeenCalled();
  });
});
