import { displayLabel } from './preferences';

test('preserves the label unless compact labels are enabled', () => {
  expect(displayLabel('  Morning  ', { compactLabels: false })).toBe('  Morning  ');
  expect(displayLabel('  Morning  ', { compactLabels: true })).toBe('Morning');
});
