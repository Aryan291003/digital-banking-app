import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';
import { initialAccounts, initialTransactions, payees } from '../data/mockData';
import type { Account, Transaction, TransferRequest } from '../types';
import { toIsoDate } from '../utils/format';

type BankContextValue = {
  accounts: Account[];
  transactions: Transaction[];
  transfer: (request: TransferRequest) => boolean;
};

const BankContext = createContext<BankContextValue | null>(null);

export function BankProvider({ children }: PropsWithChildren) {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [transactions, setTransactions] = useState(initialTransactions);

  const value = useMemo<BankContextValue>(
    () => ({
      accounts,
      transactions,
      transfer: ({ fromId, toId, amountCents }) => {
        const source = accounts.find((account) => account.id === fromId);
        const recipient = [...accounts, ...payees].find((entry) => entry.id === toId);
        if (!source || !recipient || fromId === toId || amountCents <= 0 || amountCents > source.balanceCents) {
          return false;
        }
        const isInternal = accounts.some((account) => account.id === toId);
        setAccounts(
          accounts.map((account) => {
            if (account.id === fromId) {
              return { ...account, balanceCents: account.balanceCents - amountCents };
            }
            if (account.id === toId) {
              return { ...account, balanceCents: account.balanceCents + amountCents };
            }
            return account;
          }),
        );
        setTransactions([
          {
            id: `t${Date.now()}`,
            title: isInternal ? `${source.name} to ${recipient.name}` : recipient.name,
            category: 'Transfer',
            date: toIsoDate(new Date()),
            amountCents: isInternal ? amountCents : -amountCents,
            internal: isInternal,
            icon: 'swap-horizontal-outline',
          },
          ...transactions,
        ]);
        return true;
      },
    }),
    [accounts, transactions],
  );

  return <BankContext.Provider value={value}>{children}</BankContext.Provider>;
}

export function useBank() {
  const context = useContext(BankContext);
  if (!context) {
    throw new Error('useBank must be used within BankProvider');
  }
  return context;
}
