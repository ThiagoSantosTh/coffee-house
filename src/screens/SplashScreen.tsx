import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { Text } from '../components/Text';
import type { ScreenProps } from '../navigation/types';
import { colors } from '../theme';

export function SplashScreen({ navigation }: ScreenProps<'Splash'>) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.screen}>
      <ImageBackground
        source={require('../../assets/images/splash.jpg')}
        style={styles.photo}
        resizeMode="cover"
      >
        <LinearGradient colors={['transparent', '#000']} style={styles.fade} />
      </ImageBackground>
      <View style={[styles.copy, { paddingBottom: insets.bottom + 28 }]}>
        <Text weight="semi" size={33} color={colors.white} style={styles.title}>
          Café tão bom que seu paladar vai adorar.
        </Text>
        <Text color="#A9A9A9" style={styles.text}>
          O melhor, o mais saboroso. Venha conhecer a nossa linha de produtos.
        </Text>
        <Button
          label="Comece já"
          icon={<Ionicons name="arrow-forward" size={20} color={colors.white} />}
          onPress={() => navigation.replace('Home')}
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000' },
  photo: { flex: 1, justifyContent: 'flex-end' },
  fade: { height: 180 },
  copy: { paddingHorizontal: 34, gap: 14, marginTop: -40 },
  title: { textAlign: 'center', lineHeight: 42 },
  text: { textAlign: 'center', lineHeight: 22 },
  button: { marginTop: 12 },
});
