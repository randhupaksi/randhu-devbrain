type Account = { accountId: string; name: string };

// Render a work order heading with account identitiy.
export function AccountHeading({ account }: { account: Account }) {
  return (
    <header className="work-order-heading">
      <p className="work-order-heading__account">{account.name}</p>
      <h1>Work order {account.accountId}</h1>
    </header>
  );
}
