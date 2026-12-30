import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Chip } from '../components/Chip';
import { Screen } from '../components/Screen';
import { useBank } from '../context/BankContext';
import { payees } from '../data/mockData';
import { colors, radius, spacing } from '../theme';
import { formatMoney, parseAmount } from '../utils/format';

export function TransferScreen() {
  const { accounts, transfer } = useBank();
  const [fromId, setFromId] = useState(accounts[0].id);
  const [toId, setToId] = useState(payees[0].id);
  const [amount, setAmount] = useState('');
  const [confirmation, setConfirmation] = useState('');

  const source = accounts.find((account) => account.id === fromId) ?? accounts[0];
  const recipients = [...accounts.filter((account) => account.id !== fromId), ...payees];
  const recipient = recipients.find((entry) => entry.id === toId) ?? recipients[0];
  const amountCents = parseAmount(amount);
  const insufficient = amountCents > source.balanceCents;
  const canSubmit = amountCents > 0 && !insufficient;

  const submit = () => {
    if (transfer({ fromId, toId: recipient.id, amountCents })) {
      setConfirmation(`${formatMoney(amountCents)} sent to ${recipient.name}`);
      setAmount('');
    }
  };

  return (
    <Screen title="Transfer">
      <Text style={styles.label}>From</Text>
      <View style={styles.chips}>
        {accounts.map((account) => (
          <Chip
            key={account.id}
            label={account.name}
            selected={account.id === fromId}
            onPress={() => {
              setFromId(account.id);
              setConfirmation('');
            }}
          />
        ))}
      </View>
      <Text style={styles.hint}>Available: {formatMoney(source.balanceCents)}</Text>

      <Text style={styles.label}>To</Text>
      <View style={styles.chips}>
        {recipients.map((entry) => (
          <Chip
            key={entry.id}
            label={entry.name}
            selected={entry.id === recipient.id}
            onPress={() => {
              setToId(entry.id);
              setConfirmation('');
            }}
          />
        ))}
      </View>

      <Text style={styles.label}>Amount</Text>
      <TextInput
        accessibilityLabel="Amount"
        style={styles.input}
        placeholder="0.00"
        placeholderTextColor={colors.muted}
        keyboardType="decimal-pad"
        value={amount}
        onChangeText={(value) => {
          setAmount(value);
          setConfirmation('');
        }}
      />
      {insufficient ? <Text style={styles.error}>Insufficient funds</Text> : null}

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !canSubmit }}
        disabled={!canSubmit}
        onPress={submit}
        style={[styles.button, !canSubmit && styles.disabled]}
      >
        <Text style={styles.buttonLabel}>
          {canSubmit ? `Send ${formatMoney(amountCents)}` : 'Send money'}
        </Text>
      </Pressable>

      {confirmation ? (
        <Text accessibilityLiveRegion="polite" style={styles.success}>
          {confirmation}
        </Text>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 15, fontWeight: '700', color: colors.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  hint: { fontSize: 13, color: colors.muted },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },
  error: { color: colors.danger, fontSize: 13 },
  button: { backgroundColor: colors.primary, borderRadius: radius.md, padding: spacing.lg, alignItems: 'center' },
  disabled: { opacity: 0.45 },
  buttonLabel: { color: colors.onDark, fontSize: 16, fontWeight: '700' },
  success: {
    backgroundColor: colors.successSoft,
    color: colors.success,
    borderRadius: radius.sm,
    padding: spacing.md,
    textAlign: 'center',
    fontWeight: '600',
  },
});
