import { exportCsv, importCsv } from '../src/csv';

test('imports the established three-column format', () => {
  expect(importCsv('id,label,enabled\n1,Example,true')).toEqual([
    { id: '1', label: 'Example', enabled: true },
  ]);
});

test('rejects unsupported boolean values', () => {
  expect(() => importCsv('id,label,enabled\n1,Example,yes')).toThrow('Invalid enabled value');
});
