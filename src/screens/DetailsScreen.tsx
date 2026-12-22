import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { findProduct, unitPrice, useCart } from '../cart';
import { Button } from '../components/Button';
import { Choice } from '../components/Choice';
import { Header } from '../components/Header';
import { ProductImage } from '../components/ProductImage';
import { Text } from '../components/Text';
import { MILKS, MILK_EXTRA, SIZES, brl, type Milk, type Size } from '../data';
import type { ScreenProps } from '../navigation/types';
import { colors, shadow } from '../theme';

export function DetailsScreen({ navigation, route }: ScreenProps<'Details'>) {
  const insets = useSafeAreaInsets();
  const { dispatch, favorites } = useCart();
  const product = findProduct(route.params.id);
  const [size, setSize] = useState<Size>('M');
  const [milk, setMilk] = useState<Milk>('Integral');
  const [expanded, setExpanded] = useState(false);

  const options = {
    size: product.oneSize ? undefined : size,
    milk: product.hasMilk ? milk : undefined,
  };
  const favorite = favorites.includes(product.id);

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <Header
        title="Detalhes"
        onBack={navigation.goBack}
        right={
          <Pressable
            onPress={() => dispatch({ type: 'favorite', id: product.id })}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={favorite ? 'Remover dos favoritos' : 'Favoritar'}
          >
            <Ionicons
              name={favorite ? 'heart' : 'heart-outline'}
              size={24}
              color={favorite ? colors.promo : colors.ink}
            />
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={styles.content}>
        <ProductImage product={product} width="100%" height={226} />
        <View>
          <Text weight="semi" size={20}>
            {product.name}
          </Text>
          <Text size={12} color={colors.muted}>
            {product.detail}
          </Text>
        </View>
        <View style={styles.rating}>
          <Ionicons name="star" size={18} color="#FBBE21" />
          <Text weight="semi" size={16}>
            {product.rating.toFixed(1).replace('.', ',')}
          </Text>
          <Text size={12} color={colors.muted}>
            ({product.reviews})
          </Text>
        </View>
        <View style={styles.about}>
          <Text weight="semi" size={16}>
            Descrição
          </Text>
          <Text
            color={colors.muted}
            numberOfLines={expanded ? undefined : 3}
            style={styles.paragraph}
          >
            {product.about}
          </Text>
          {product.about.length > 130 && (
            <Text weight="semi" color={colors.caramel} onPress={() => setExpanded(e => !e)}>
              {expanded ? 'Ler menos' : 'Ler mais'}
            </Text>
          )}
        </View>
        {!product.oneSize && (
          <Choice title="Tamanhos" options={SIZES} value={size} onChange={setSize} />
        )}
        {product.hasMilk && (
          <Choice
            title="Leite"
            options={MILKS}
            value={milk}
            onChange={setMilk}
            hint={m => (MILK_EXTRA[m] ? `+ ${brl(MILK_EXTRA[m])}` : undefined)}
          />
        )}
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: insets.bottom + 18 }]}>
        <View>
          <Text size={12} color={colors.muted}>
            Preço
          </Text>
          <Text weight="semi" size={18} color={colors.caramel}>
            {brl(unitPrice(product, options.size, options.milk))}
          </Text>
        </View>
        <Button
          label="Compre agora"
          style={styles.buy}
          onPress={() => {
            dispatch({ type: 'add', product, ...options });
            navigation.navigate('Bag');
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: 30, paddingBottom: 28, gap: 20 },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  about: { gap: 8 },
  paragraph: { lineHeight: 22 },
  footer: {
    paddingHorizontal: 30,
    paddingTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 34,
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    ...shadow,
  },
  buy: { flex: 1 },
});
