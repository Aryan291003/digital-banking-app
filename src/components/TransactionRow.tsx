import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import type { Transaction } from '../types';
import { formatDate, formatMoney, formatSignedMoney } from '../utils/format';

export function TransactionRow({ transaction }: { transaction: Transaction }) {
  const { title, category, date, amountCents, icon, internal } = transaction;
  const isIncome = !internal && amountCents > 0;

  return (
    <View style={styles.row}>
      <View style={styles.icon}>
        <Ionicons name={icon} size={20} color={colors.primary} />
      </View>
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.meta}>
          {category} · {formatDate(date)}
        </Text>
      </View>
      <Text style={[styles.amount, isIncome && styles.income]}>
        {internal ? formatMoney(amountCents) : formatSignedMoney(amountCents)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  icon: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  details: { flex: 1, gap: 2 },
  title: { fontSize: 15, fontWeight: '600', color: colors.text },
  meta: { fontSize: 13, color: colors.muted },
  amount: { fontSize: 15, fontWeight: '600', color: colors.text },
  income: { color: colors.success },
});
