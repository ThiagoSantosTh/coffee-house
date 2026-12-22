import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart, type CartItem, type Mode } from '../cart';
import { Button } from '../components/Button';
import { Header } from '../components/Header';
import { ProductImage } from '../components/ProductImage';
import { Text } from '../components/Text';
import { brl } from '../data';
import type { ScreenProps } from '../navigation/types';
import { colors, fonts, shadow } from '../theme';

const MODES: { id: Mode; label: string }[] = [
  { id: 'delivery', label: 'Entrega' },
  { id: 'pickup', label: 'Retirar' },
];

export function BagScreen({ navigation }: ScreenProps<'Bag'>) {
  const insets = useSafeAreaInsets();
  const { items, mode, address, note, subtotal, discount, fee, fullFee, total, dispatch } =
    useCart();
  const [editing, setEditing] = useState<'address' | 'note' | null>(null);
  const delivery = mode === 'delivery';

  const finish = () => {
    dispatch({ type: 'clear' });
    navigation.reset({
      index: 1,
      routes: [{ name: 'Home' }, { name: 'Tracking', params: { mode, address } }],
    });
  };

  if (items.length === 0) {
    return (
      <View style={[styles.screen, { paddingTop: insets.top }]}>
        <Header title="Sacola" onBack={navigation.goBack} />
        <View style={styles.empty}>
          <MaterialCommunityIcons name="coffee-outline" size={64} color={colors.caramel} />
          <Text weight="semi" size={18}>
            Sua sacola está vazia
          </Text>
          <Text color={colors.muted}>Escolha um café para começar.</Text>
          <Button
            label="Ver cardápio"
            onPress={() => navigation.navigate('Home')}
            style={styles.emptyButton}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <Header
        title="Sacola"
        onBack={navigation.goBack}
        right={
          <Text
            weight="semi"
            size={12}
            color={colors.promo}
            onPress={() => dispatch({ type: 'clear' })}
          >
            Limpar
          </Text>
        }
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.segment}>
          {MODES.map(m => (
            <Pressable
              key={m.id}
              onPress={() => dispatch({ type: 'mode', mode: m.id })}
              accessibilityRole="tab"
              accessibilityState={{ selected: mode === m.id }}
              style={[styles.segmentItem, mode === m.id && styles.segmentOn]}
            >
              <Text
                weight={mode === m.id ? 'semi' : 'regular'}
                size={16}
                color={mode === m.id ? colors.white : colors.ink}
              >
                {m.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.section}>
          <Text weight="semi" size={16}>
            {delivery ? 'Entregar no endereço' : 'Retirar na loja'}
          </Text>
          <View style={styles.place}>
            <View style={styles.pin}>
              <Ionicons
                name={delivery ? 'location' : 'storefront'}
                size={20}
                color={colors.caramel}
              />
            </View>
            <View style={styles.fill}>
              <Text weight="semi" size={15}>
                {delivery ? address : 'Coffee House Centro'}
              </Text>
              <Text size={12} color={colors.muted}>
                {delivery ? 'Suíça, Salvador' : 'Pronto em 10 minutos, sem fila'}
              </Text>
            </View>
          </View>
          <View style={styles.pills}>
            {delivery && (
              <Pill
                icon="create-outline"
                label="Editar endereço"
                onPress={() => setEditing('address')}
              />
            )}
            <Pill
              icon="document-text-outline"
              label={note ? 'Editar nota' : 'Adicionar nota'}
              onPress={() => setEditing('note')}
            />
          </View>
          {editing && (
            <TextInput
              autoFocus
              value={editing === 'address' ? address : note}
              onChangeText={text =>
                dispatch(
                  editing === 'address'
                    ? { type: 'address', address: text }
                    : { type: 'note', note: text },
                )
              }
              onBlur={() => setEditing(null)}
              onSubmitEditing={() => setEditing(null)}
              placeholder={editing === 'address' ? 'Rua e número' : 'Ex.: tocar o interfone 12'}
              placeholderTextColor={colors.muted}
              style={styles.input}
            />
          )}
          {!editing && note !== '' && <Text color={colors.muted}>Nota: {note}</Text>}
        </View>

        <View style={styles.items}>
          {items.map(item => (
            <Line
              key={item.key}
              item={item}
              onQty={by => dispatch({ type: 'qty', key: item.key, by })}
            />
          ))}
        </View>

        {discount > 0 && (
          <View style={styles.promo}>
            <MaterialCommunityIcons name="sale" size={22} color={colors.caramel} />
            <Text weight="semi" style={styles.fill}>
              Leve 2, pague 1 aplicado
            </Text>
          </View>
        )}

        <View style={styles.section}>
          <Text weight="semi" size={16}>
            Resumo do pagamento
          </Text>
          <Row label="Preço" value={brl(subtotal)} />
          {discount > 0 && (
            <Row label="Desconto" value={`- ${brl(discount)}`} color={colors.green} />
          )}
          {delivery && (
            <Row label="Taxa de entrega" value={brl(fee)} old={brl(fullFee)} color={colors.green} />
          )}
          <View style={styles.total}>
            <Text>{delivery ? 'Total com a entrega' : 'Total'}</Text>
            <Text weight="semi" size={17}>
              {brl(total)}
            </Text>
          </View>
        </View>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: insets.bottom + 18 }]}>
        <Button label={`Comprar por ${brl(total)}`} onPress={finish} />
      </View>
    </View>
  );
}

function Pill({
  icon,
  label,
  onPress,
}: {
  icon: 'create-outline' | 'document-text-outline';
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.pill} accessibilityRole="button">
      <Ionicons name={icon} size={14} color={colors.ink} />
      <Text size={12}>{label}</Text>
    </Pressable>
  );
}

function Line({ item, onQty }: { item: CartItem; onQty: (by: 1 | -1) => void }) {
  const options = [
    item.product.detail,
    item.size && `tamanho ${item.size}`,
    item.milk && `leite ${item.milk.toLowerCase()}`,
  ];
  return (
    <View style={styles.line}>
      <ProductImage product={item.product} width={54} height={54} radius={12} />
      <View style={styles.fill}>
        <Text weight="semi" size={16}>
          {item.product.name}
        </Text>
        <Text size={12} color={colors.muted}>
          {options.filter(Boolean).join(', ')}
        </Text>
      </View>
      <View style={styles.qty}>
        <Pressable
          onPress={() => onQty(-1)}
          style={styles.round}
          accessibilityLabel="Diminuir quantidade"
        >
          <Ionicons name="remove" size={16} color={colors.ink} />
        </Pressable>
        <Text weight="semi">{item.qty}</Text>
        <Pressable
          onPress={() => onQty(1)}
          style={styles.round}
          accessibilityLabel="Aumentar quantidade"
        >
          <Ionicons name="add" size={16} color={colors.ink} />
        </Pressable>
      </View>
    </View>
  );
}

function Row({
  label,
  value,
  old,
  color,
}: {
  label: string;
  value: string;
  old?: string;
  color?: string;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.fill}>{label}</Text>
      {old && (
        <Text color={colors.promo} style={styles.old}>
          {old}
        </Text>
      )}
      <Text weight="semi" color={color}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  fill: { flex: 1 },
  content: { paddingHorizontal: 30, paddingBottom: 28, gap: 24 },
  segment: { flexDirection: 'row', backgroundColor: '#F0F0F0', borderRadius: 14, padding: 4 },
  segmentItem: {
    flex: 1,
    height: 42,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentOn: { backgroundColor: colors.caramel },
  section: { gap: 14 },
  place: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  pin: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.foam,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pills: { flexDirection: 'row', gap: 10 },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DEDEDE',
    backgroundColor: colors.white,
  },
  input: {
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.caramel,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    fontFamily: fonts.regular,
    color: colors.ink,
  },
  items: {
    gap: 18,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.line,
  },
  line: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  qty: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  round: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  promo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 56,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  old: { textDecorationLine: 'line-through' },
  total: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  footer: {
    paddingHorizontal: 30,
    paddingTop: 16,
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    ...shadow,
  },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, paddingBottom: 80 },
  emptyButton: { width: 220, marginTop: 14 },
});
