import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStack = {
  Splash: undefined;
  Home: undefined;
  Details: { id: string };
  Bag: undefined;
  Tracking: { mode: 'delivery' | 'pickup'; address: string };
};

export type ScreenProps<T extends keyof RootStack> = NativeStackScreenProps<RootStack, T>;
