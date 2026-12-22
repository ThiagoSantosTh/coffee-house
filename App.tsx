import { Sora_400Regular, Sora_600SemiBold, Sora_700Bold, useFonts } from '@expo-google-fonts/sora';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CartProvider } from './src/cart';
import type { RootStack } from './src/navigation/types';
import { BagScreen } from './src/screens/BagScreen';
import { DetailsScreen } from './src/screens/DetailsScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { SplashScreen } from './src/screens/SplashScreen';
import { TrackingScreen } from './src/screens/TrackingScreen';

const Stack = createNativeStackNavigator<RootStack>();
const lightBar = { statusBarStyle: 'light' as const };

export default function App() {
  const [ready] = useFonts({ Sora_400Regular, Sora_600SemiBold, Sora_700Bold });
  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false, statusBarStyle: 'dark' }}>
            <Stack.Screen name="Splash" component={SplashScreen} options={lightBar} />
            <Stack.Screen name="Home" component={HomeScreen} options={lightBar} />
            <Stack.Screen name="Details" component={DetailsScreen} />
            <Stack.Screen name="Bag" component={BagScreen} />
            <Stack.Screen name="Tracking" component={TrackingScreen} />
          </Stack.Navigator>
        </NavigationContainer>
        <StatusBar style="auto" />
      </CartProvider>
    </SafeAreaProvider>
  );
}
