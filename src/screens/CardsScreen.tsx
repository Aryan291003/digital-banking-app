import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { Surface } from '../components/Surface';
import { ToggleRow } from '../components/ToggleRow';
import { user } from '../data/mockData';
import { colors, radius, spacing } from '../theme';
import { formatMoney } from '../utils/format';

const spentCents = 124500;
const limitCents = 300000;

export function CardsScreen() {
  const [frozen, setFrozen] = useState(false);
  const [online, setOnline] = useState(true);
  const [contactless, setContactless] = useState(true);

  return (
    <Screen title="Cards">
      <View style={[styles.card, frozen && styles.frozen]}>
        <View style={styles.spaceBetween}>
          <Text style={styles.cardType}>Debit</Text>
          <Ionicons name={frozen ? 'snow-outline' : 'wifi-outline'} size={24} color={colors.onDark} />
        </View>
        <Text style={styles.number}>•••• •••• •••• 4821</Text>
        <View style={styles.spaceBetween}>
          <Text style={styles.cardText}>{user.name}</Text>
          <Text style={styles.cardText}>{frozen ? 'Frozen' : '09/29'}</Text>
        </View>
      </View>

      <Surface>
        <ToggleRow icon="snow-outline" label="Freeze card" value={frozen} onValueChange={setFrozen} />
        <ToggleRow icon="globe-outline" label="Online payments" value={online} onValueChange={setOnline} />
        <ToggleRow icon="wifi-outline" label="Contactless" value={contactless} onValueChange={setContactless} />
      </Surface>

      <Surface>
        <View style={styles.limit}>
          <Text style={styles.limitTitle}>Monthly spending limit</Text>
          <View style={styles.track}>
            <View style={[styles.progress, { width: `${(spentCents / limitCents) * 100}%` }]} />
          </View>
          <Text style={styles.limitText}>
            {formatMoney(spentCents)} of {formatMoney(limitCents)}
          </Text>
        </View>
      </Surface>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.primary, borderRadius: radius.lg, padding: spacing.xl, gap: spacing.xl },
  frozen: { backgroundColor: colors.muted },
  spaceBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardType: { color: colors.onDark, fontSize: 16, fontWeight: '700' },
  number: { color: colors.onDark, fontSize: 22, letterSpacing: 2 },
  cardText: { color: colors.onDark, fontSize: 14, fontWeight: '600' },
  limit: { paddingVertical: spacing.md, gap: spacing.md },
  limitTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  track: { height: 8, borderRadius: radius.pill, backgroundColor: colors.primarySoft, overflow: 'hidden' },
  progress: { height: '100%', backgroundColor: colors.primary },
  limitText: { fontSize: 13, color: colors.muted },
});
