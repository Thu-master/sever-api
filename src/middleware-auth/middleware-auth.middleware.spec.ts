import { MiddlewareAuthMiddleware } from '../auth/middleware-auth.middleware';

describe('MiddlewareAuthMiddleware', () => {
  it('should be defined', () => {
    expect(new MiddlewareAuthMiddleware()).toBeDefined();
  });
});
