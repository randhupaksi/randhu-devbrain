type DemoRecord = { id: string; label: string };

export function seedDemo(records: Map<string, DemoRecord>): void {
  const examples: DemoRecord[] = [
    { id: 'demo-001', label: 'Sample North' },
    { id: 'demo-002', label: 'Sample South' },
  ];
  for (const record of examples) records.set(record.id, record);
}
