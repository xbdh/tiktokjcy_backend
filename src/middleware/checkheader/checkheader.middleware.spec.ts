import { CheckheaderMiddleware } from './checkheader.middleware';

describe('CheckheaderMiddleware', () => {
  it('should be defined', () => {
    expect(new CheckheaderMiddleware()).toBeDefined();
  });
});
