import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, StyleSheet, View, type DimensionValue } from 'react-native';
import type { Product } from '../data';
import { colors } from '../theme';

type Props = { product: Product; width: DimensionValue; height: number; radius?: number };

// nem todo item do cardápio tem foto; nesse caso mostra um ícone da categoria
export function ProductImage({ product, width, height, radius = 16 }: Props) {
  if (product.image) {
    return (
      <Image
        source={product.image}
        accessibilityLabel={`${product.name} ${product.detail}`}
        style={{ width, height, borderRadius: radius }}
        resizeMode="cover"
      />
    );
  }
  return (
    <View style={[styles.empty, { width, height, borderRadius: radius }]}>
      <MaterialCommunityIcons
        name={product.category === 'Cookies' ? 'cookie-outline' : 'coffee-outline'}
        size={height * 0.42}
        color={colors.caramel}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { backgroundColor: colors.foam, alignItems: 'center', justifyContent: 'center' },
});
