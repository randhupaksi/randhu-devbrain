import { seedDemo } from './seed-demo';

test('seeding twice retains the same bounded record set', () => {
  const records = new Map();
  seedDemo(records);
  seedDemo(records);
  expect([...records.keys()]).toEqual(['demo-001', 'demo-002']);
});
