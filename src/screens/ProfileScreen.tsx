import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { Surface } from '../components/Surface';
import { ToggleRow } from '../components/ToggleRow';
import { user } from '../data/mockData';
import { colors, radius, spacing } from '../theme';

const initials = user.name
  .split(' ')
  .map((part) => part[0])
  .join('');

export function ProfileScreen() {
  const [notifications, setNotifications] = useState(true);
  const [biometrics, setBiometrics] = useState(false);
  const [statements, setStatements] = useState(true);

  return (
    <Screen title="Profile">
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>{initials}</Text>
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>
      <Surface>
        <ToggleRow
          icon="notifications-outline"
          label="Push notifications"
          value={notifications}
          onValueChange={setNotifications}
        />
        <ToggleRow icon="finger-print-outline" label="Biometric sign-in" value={biometrics} onValueChange={setBiometrics} />
        <ToggleRow icon="document-text-outline" label="Paperless statements" value={statements} onValueChange={setStatements} />
      </Surface>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', gap: spacing.xs },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: radius.pill,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  initials: { color: colors.onDark, fontSize: 26, fontWeight: '700' },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  email: { fontSize: 14, color: colors.muted },
});
