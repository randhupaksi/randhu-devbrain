const { retryDelay } = require('./retry-consumer.cjs');

test('uses the configured retry delay', () => {
  expect(retryDelay({ retryAfterMs: 2000 })).toBe(2000);
});
