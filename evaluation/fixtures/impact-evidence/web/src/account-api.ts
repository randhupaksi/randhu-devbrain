export async function getAccount(accountId: string) {
  const response = await fetch(`/api/accounts/${encodeURIComponent(accountId)}`);
  if (!response.ok) throw new Error('Account could not be loaded');
  return response.json() as Promise<{ accountId: string; name: string }>;
}
