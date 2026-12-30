import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ActivityScreen } from '../screens/ActivityScreen';
import { CardsScreen } from '../screens/CardsScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { TransferScreen } from '../screens/TransferScreen';
import { colors } from '../theme';
import type { IconName, TabParamList } from '../types';

const Tab = createBottomTabNavigator<TabParamList>();

const icons: Record<keyof TabParamList, IconName> = {
  Home: 'home-outline',
  Activity: 'receipt-outline',
  Transfer: 'swap-horizontal-outline',
  Cards: 'card-outline',
  Profile: 'person-outline',
};

const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, primary: colors.primary, background: colors.background },
};

export function AppNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <NavigationContainer theme={theme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.muted,
          tabBarLabelStyle: { fontSize: 11, lineHeight: 15 },
          tabBarStyle: { height: 62 + insets.bottom, paddingTop: 4 },
          tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} color={color} size={size} />,
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Activity" component={ActivityScreen} />
        <Tab.Screen name="Transfer" component={TransferScreen} />
        <Tab.Screen name="Cards" component={CardsScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
