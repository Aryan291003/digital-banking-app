import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BankProvider } from './src/context/BankContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <BankProvider>
        <AppNavigator />
        <StatusBar style="dark" />
      </BankProvider>
    </SafeAreaProvider>
  );
}
