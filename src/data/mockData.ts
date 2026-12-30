import type { Account, Payee, Transaction } from '../types';

export const user = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
};

export const initialAccounts: Account[] = [
  { id: 'chequing', name: 'Chequing', lastFour: '4821', balanceCents: 845230 },
  { id: 'savings', name: 'Savings', lastFour: '1907', balanceCents: 2315000 },
];

export const payees: Payee[] = [
  { id: 'jordan', name: 'Jordan Lee' },
  { id: 'priya', name: 'Priya Shah' },
  { id: 'utilities', name: 'City Utilities' },
];

export const initialTransactions: Transaction[] = [
  { id: 't1', title: 'Fresh Market', category: 'Groceries', date: '2026-12-28', amountCents: -8642, icon: 'cart-outline' },
  { id: 't2', title: 'Payroll Deposit', category: 'Income', date: '2026-12-24', amountCents: 264000, icon: 'briefcase-outline' },
  { id: 't3', title: 'Corner Coffee', category: 'Dining', date: '2026-12-23', amountCents: -675, icon: 'cafe-outline' },
  { id: 't4', title: 'Transit Pass', category: 'Transport', date: '2026-12-21', amountCents: -10200, icon: 'bus-outline' },
  { id: 't5', title: 'City Utilities', category: 'Bills', date: '2026-12-18', amountCents: -13480, icon: 'flash-outline' },
  { id: 't6', title: 'Streaming Plan', category: 'Entertainment', date: '2026-12-15', amountCents: -1699, icon: 'play-circle-outline' },
  { id: 't7', title: 'Payroll Deposit', category: 'Income', date: '2026-12-10', amountCents: 264000, icon: 'briefcase-outline' },
  { id: 't8', title: 'Monthly Rent', category: 'Housing', date: '2026-12-01', amountCents: -145000, icon: 'home-outline' },
];
