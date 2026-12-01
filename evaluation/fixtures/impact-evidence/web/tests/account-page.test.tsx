import { render, screen } from '@testing-library/react';
import { AccountHeading } from '../src/account-page';

it('shows the account name and identifier in the work-order heading', () => {
  render(<AccountHeading account={{ accountId: 'acct-17', name: 'North team' }} />);
  expect(screen.getByRole('heading', { name: 'Work order acct-17' })).toBeVisible();
  expect(screen.getByText('North team')).toBeVisible();
});
