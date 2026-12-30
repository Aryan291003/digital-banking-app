import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Chip } from '../components/Chip';
import { Screen } from '../components/Screen';
import { Surface } from '../components/Surface';
import { TransactionRow } from '../components/TransactionRow';
import { useBank } from '../context/BankContext';
import { colors, radius, spacing } from '../theme';

const filters = ['All', 'Income', 'Spending'] as const;

export function ActivityScreen() {
  const { transactions } = useBank();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const search = query.trim().toLowerCase();

  const results = transactions.filter(
    ({ title, category, amountCents, internal }) =>
      `${title} ${category}`.toLowerCase().includes(search) &&
      (filter === 'All' || (!internal && (filter === 'Income' ? amountCents > 0 : amountCents < 0))),
  );

  return (
    <Screen title="Activity">
      <TextInput
        accessibilityLabel="Search transactions"
        style={styles.input}
        placeholder="Search transactions"
        placeholderTextColor={colors.muted}
        value={query}
        onChangeText={setQuery}
      />
      <View style={styles.filters}>
        {filters.map((option) => (
          <Chip key={option} label={option} selected={filter === option} onPress={() => setFilter(option)} />
        ))}
      </View>
      {results.length ? (
        <Surface>
          {results.map((transaction) => (
            <TransactionRow key={transaction.id} transaction={transaction} />
          ))}
        </Surface>
      ) : (
        <Text style={styles.empty}>No transactions found</Text>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    fontSize: 15,
    color: colors.text,
  },
  filters: { flexDirection: 'row', gap: spacing.sm },
  empty: { textAlign: 'center', color: colors.muted, paddingVertical: spacing.xl },
});
