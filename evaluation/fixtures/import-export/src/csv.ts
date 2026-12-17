import type { RecordRow } from './records';

export function exportCsv(rows: RecordRow[]): string {
  return ['id,label,enabled', ...rows.map((row) => `${row.id},${row.label},${row.enabled}`)].join('\n');
}

export function importCsv(input: string): RecordRow[] {
  return input.trim().split('\n').slice(1).map((line) => {
    const [id, label, enabled] = line.split(',');
    if (enabled !== 'true' && enabled !== 'false') throw new Error('Invalid enabled value');
    return { id, label, enabled: enabled === 'true' };
  });
}
