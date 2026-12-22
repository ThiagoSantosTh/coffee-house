import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { brl, type Product } from '../data';
import { colors, shadow } from '../theme';
import { ProductImage } from './ProductImage';
import { Text } from './Text';

export function ProductCard({
  product,
  onOpen,
  onAdd,
}: {
  product: Product;
  onOpen: () => void;
  onAdd: () => void;
}) {
  return (
    <Pressable style={styles.card} onPress={onOpen}>
      <ProductImage product={product} width="100%" height={132} />
      <View style={styles.rating}>
        <Ionicons name="star" size={10} color="#FBBE21" />
        <Text weight="semi" size={10} color={colors.white}>
          {product.rating.toFixed(1)}
        </Text>
      </View>
      <View style={styles.body}>
        <Text weight="semi" size={16} numberOfLines={1}>
          {product.name}
        </Text>
        <Text size={12} color={colors.muted} numberOfLines={1}>
          {product.detail}
        </Text>
        <View style={styles.foot}>
          <Text weight="semi" size={17}>
            {brl(product.price)}
          </Text>
          <Pressable
            onPress={onAdd}
            hitSlop={8}
            style={styles.add}
            accessibilityRole="button"
            accessibilityLabel={`Adicionar ${product.name} ${product.detail}`}
          >
            <Ionicons name="add" size={20} color={colors.white} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: colors.white, borderRadius: 18, padding: 4, ...shadow },
  rating: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  body: { paddingHorizontal: 8, paddingTop: 12, paddingBottom: 8, gap: 2 },
  foot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  add: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.caramel,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
