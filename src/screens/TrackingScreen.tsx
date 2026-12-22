import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CityMap } from '../components/CityMap';
import { Text } from '../components/Text';
import type { ScreenProps } from '../navigation/types';
import { colors, shadow } from '../theme';

type Step = {
  title: string;
  text: string;
  icon: 'receipt-text-outline' | 'coffee-maker-outline' | 'moped-outline' | 'check';
};

const STEPS: Record<'delivery' | 'pickup', Step[]> = {
  delivery: [
    {
      title: 'Pedido recebido',
      text: 'A loja já está com o seu pedido.',
      icon: 'receipt-text-outline',
    },
    {
      title: 'Preparando seu café',
      text: 'O barista começou agora.',
      icon: 'coffee-maker-outline',
    },
    { title: 'Entregando seu pedido', text: 'O entregador está a caminho.', icon: 'moped-outline' },
    { title: 'Pedido entregue', text: 'Bom café!', icon: 'check' },
  ],
  pickup: [
    {
      title: 'Pedido recebido',
      text: 'A loja já está com o seu pedido.',
      icon: 'receipt-text-outline',
    },
    {
      title: 'Preparando seu café',
      text: 'O barista começou agora.',
      icon: 'coffee-maker-outline',
    },
    { title: 'Pronto para retirar', text: 'É só passar no balcão, sem fila.', icon: 'check' },
  ],
};

const TICK = 400;
const DURATION = 40_000; // o pedido inteiro leva 40s na demonstração

export function TrackingScreen({ navigation, route }: ScreenProps<'Tracking'>) {
  const insets = useSafeAreaInsets();
  const { mode, address } = route.params;
  const steps = STEPS[mode];
  const [elapsed, setElapsed] = useState(0);
  const done = elapsed >= DURATION;

  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => setElapsed(e => Math.min(DURATION, e + TICK)), TICK);
    return () => clearInterval(timer);
  }, [done]);

  const progress = elapsed / DURATION;
  // entrega: 15% recebido, 25% preparo, 60% rua
  const step = done
    ? steps.length - 1
    : progress < 0.15
      ? 0
      : progress < 0.4 || mode === 'pickup'
        ? 1
        : 2;
  const minutes = Math.ceil((1 - progress) * (mode === 'delivery' ? 25 : 10));
  const ride = mode === 'delivery' ? Math.max(0, (progress - 0.4) / 0.6) : 0;
  const current = steps[step];

  return (
    <View style={styles.screen}>
      <View style={styles.map}>
        <CityMap progress={mode === 'delivery' ? ride : undefined} />
      </View>
      <Pressable
        onPress={() => navigation.navigate('Home')}
        style={[styles.back, { top: insets.top + 12 }]}
        accessibilityRole="button"
        accessibilityLabel="Voltar ao início"
      >
        <Ionicons name="chevron-back" size={22} color={colors.ink} />
      </Pressable>

      <View style={[styles.sheet, { paddingBottom: insets.bottom + 24 }]}>
        <View style={styles.grab} />
        <Text weight="semi" size={18} style={styles.center} accessibilityLiveRegion="polite">
          {done ? current.title : `Faltam ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}`}
        </Text>
        <Text size={12} color={colors.muted} style={styles.center}>
          {mode === 'delivery' ? 'Entregar para ' : 'Retirar em '}
          <Text weight="semi" size={12}>
            {mode === 'delivery' ? address : 'Coffee House Centro'}
          </Text>
        </Text>
        <View style={styles.bars}>
          {steps.map((s, i) => (
            <View key={s.title} style={[styles.bar, i <= step && styles.barOn]} />
          ))}
        </View>
        <View style={styles.status}>
          <View style={styles.statusIcon}>
            <MaterialCommunityIcons name={current.icon} size={28} color={colors.caramel} />
          </View>
          <View style={styles.fill}>
            <Text weight="semi">{current.title}</Text>
            <Text size={12} color={colors.muted}>
              {current.text}
            </Text>
          </View>
        </View>
        {mode === 'delivery' && (
          <View style={styles.driver}>
            <View style={styles.avatar}>
              <Text weight="semi" size={16} color={colors.caramel}>
                MM
              </Text>
            </View>
            <View style={styles.fill}>
              <Text weight="semi">Murilo Mário</Text>
              <Text size={12} color={colors.muted}>
                Entregador
              </Text>
            </View>
            <Pressable
              style={styles.call}
              accessibilityRole="button"
              accessibilityLabel="Ligar para o entregador"
              onPress={() => Alert.alert('Ligação', 'O entregador é fictício nesta versão.')}
            >
              <Ionicons name="call-outline" size={20} color={colors.ink} />
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F5F5' },
  fill: { flex: 1 },
  center: { textAlign: 'center' },
  map: { flex: 1, marginBottom: -24 },
  back: {
    position: 'absolute',
    left: 28,
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 30,
    paddingTop: 12,
    gap: 10,
  },
  grab: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#E1E1E1',
    alignSelf: 'center',
    marginBottom: 8,
  },
  bars: { flexDirection: 'row', gap: 8, marginVertical: 8 },
  bar: { flex: 1, height: 4, borderRadius: 2, backgroundColor: '#DFDFDF' },
  barOn: { backgroundColor: '#36C07E' },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
  },
  statusIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  driver: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 8 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.foam,
    alignItems: 'center',
    justifyContent: 'center',
  },
  call: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
