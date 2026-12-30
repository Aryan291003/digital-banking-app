import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export type Account = {
  id: string;
  name: string;
  lastFour: string;
  balanceCents: number;
};

export type Payee = {
  id: string;
  name: string;
};

export type Transaction = {
  id: string;
  title: string;
  category: string;
  date: string;
  amountCents: number;
  icon: IconName;
  internal?: boolean;
};

export type TransferRequest = {
  fromId: string;
  toId: string;
  amountCents: number;
};

export type TabParamList = {
  Home: undefined;
  Activity: undefined;
  Transfer: undefined;
  Cards: undefined;
  Profile: undefined;
};
