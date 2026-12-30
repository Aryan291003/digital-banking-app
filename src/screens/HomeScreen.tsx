import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { Surface } from '../components/Surface';
import { TransactionRow } from '../components/TransactionRow';
import { useBank } from '../context/BankContext';
import { user } from '../data/mockData';
import { colors, radius, spacing } from '../theme';
import type { IconName, TabParamList } from '../types';
import { formatMoney } from '../utils/format';

const actions: { label: string; icon: IconName; route: keyof TabParamList }[] = [
  { label: 'Transfer', icon: 'swap-horizontal-outline', route: 'Transfer' },
  { label: 'Cards', icon: 'card-outline', route: 'Cards' },
  { label: 'Activity', icon: 'receipt-outline', route: 'Activity' },
];

export function HomeScreen({ navigation }: BottomTabScreenProps<TabParamList, 'Home'>) {
  const { accounts, transactions } = useBank();
  const [hidden, setHidden] = useState(false);
  const total = accounts.reduce((sum, account) => sum + account.balanceCents, 0);
  const display = (cents: number) => (hidden ? '••••••' : formatMoney(cents));

  return (
    <Screen>
      <View>
        <Text style={styles.greeting}>Welcome back</Text>
        <Text style={styles.name}>{user.name}</Text>
      </View>

      <View style={styles.balanceCard}>
        <View style={styles.spaceBetween}>
          <Text style={styles.balanceLabel}>Total balance</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show balances' : 'Hide balances'}
            hitSlop={12}
            onPress={() => setHidden(!hidden)}
          >
            <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={22} color={colors.onDark} />
          </Pressable>
        </View>
        <Text style={styles.balance}>{display(total)}</Text>
        {accounts.map((account) => (
          <View key={account.id} style={styles.spaceBetween}>
            <Text style={styles.accountName}>
              {account.name} •• {account.lastFour}
            </Text>
            <Text style={styles.accountBalance}>{display(account.balanceCents)}</Text>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        {actions.map((action) => (
          <Pressable
            key={action.route}
            accessibilityRole="button"
            style={styles.action}
            onPress={() => navigation.navigate(action.route)}
          >
            <Ionicons name={action.icon} size={24} color={colors.primary} />
            <Text style={styles.actionLabel}>{action.label}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Recent transactions</Text>
      <Surface>
        {transactions.slice(0, 5).map((transaction) => (
          <TransactionRow key={transaction.id} transaction={transaction} />
        ))}
      </Surface>
    </Screen>
  );
}

const styles = StyleSheet.create({
  greeting: { fontSize: 14, color: colors.muted },
  name: { fontSize: 24, fontWeight: '700', color: colors.text },
  balanceCard: { backgroundColor: colors.navy, borderRadius: radius.lg, padding: spacing.xl, gap: spacing.md },
  spaceBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  balanceLabel: { color: colors.onDarkMuted, fontSize: 14 },
  balance: { color: colors.onDark, fontSize: 36, fontWeight: '700', marginBottom: spacing.sm },
  accountName: { color: colors.onDarkMuted, fontSize: 14 },
  accountBalance: { color: colors.onDark, fontSize: 14, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: spacing.md },
  action: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionLabel: { fontSize: 13, fontWeight: '600', color: colors.text },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
});
