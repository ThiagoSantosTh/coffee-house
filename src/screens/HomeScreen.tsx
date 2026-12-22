import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState } from 'react';
import {
  FlatList,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../cart';
import { ProductCard } from '../components/ProductCard';
import { Text } from '../components/Text';
import { CATEGORIES, PRODUCTS, type Category } from '../data';
import type { ScreenProps } from '../navigation/types';
import { colors, fonts, shadow } from '../theme';

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export function HomeScreen({ navigation }: ScreenProps<'Home'>) {
  const insets = useSafeAreaInsets();
  const { count, dispatch, favorites } = useCart();
  const [category, setCategory] = useState<Category>('Cappuccino');
  const [query, setQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // a busca olha o cardápio inteiro; sem busca, vale a categoria
  const products = useMemo(() => {
    if (onlyFavorites) return PRODUCTS.filter(p => favorites.includes(p.id));
    const q = normalize(query.trim());
    if (q)
      return PRODUCTS.filter(p => normalize(`${p.name} ${p.detail} ${p.category}`).includes(q));
    return PRODUCTS.filter(p => p.category === category);
  }, [query, category, onlyFavorites, favorites]);

  const header = (
    <View>
      <LinearGradient
        colors={['#131313', '#313131']}
        style={[styles.top, { paddingTop: insets.top + 16 }]}
      >
        <Text size={12} color="#B7B7B7">
          Localização
        </Text>
        <Text weight="semi" size={16} color={colors.white}>
          Salvador, Bahia, Brasil
        </Text>
        <View style={styles.search}>
          <Ionicons name="search" size={20} color={colors.white} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="O que deseja?"
            placeholderTextColor="#989898"
            style={styles.input}
            accessibilityLabel="Buscar no cardápio"
          />
          {query !== '' && (
            <Pressable onPress={() => setQuery('')} hitSlop={10} accessibilityLabel="Limpar busca">
              <Ionicons name="close-circle" size={20} color="#989898" />
            </Pressable>
          )}
        </View>
      </LinearGradient>

      <ImageBackground
        source={require('../../assets/images/banner.jpg')}
        style={styles.banner}
        imageStyle={styles.bannerImage}
      >
        <View style={styles.promo}>
          <Text weight="bold" color={colors.white}>
            Promoção
          </Text>
        </View>
        {['Compre um e leve', 'outro de graça'].map(line => (
          <View key={line} style={styles.bannerLine}>
            <Text weight="bold" size={25} color={colors.white}>
              {line}
            </Text>
          </View>
        ))}
      </ImageBackground>

      {!onlyFavorites && query === '' && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {CATEGORIES.map(c => (
            <Pressable
              key={c}
              onPress={() => setCategory(c)}
              style={[styles.chip, c === category && styles.chipOn]}
              accessibilityRole="tab"
              accessibilityState={{ selected: c === category }}
            >
              <Text weight="semi" color={c === category ? colors.white : colors.ink}>
                {c}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
      {(onlyFavorites || query !== '') && (
        <Text weight="semi" size={16} style={styles.results}>
          {onlyFavorites ? 'Seus favoritos' : `Resultados para “${query}”`}
        </Text>
      )}
    </View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={products}
        keyExtractor={p => p.id}
        numColumns={2}
        ListHeaderComponent={header}
        columnWrapperStyle={styles.columns}
        contentContainerStyle={{ paddingBottom: insets.bottom + 110 }}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductCard
              product={item}
              onOpen={() => navigation.navigate('Details', { id: item.id })}
              onAdd={() =>
                dispatch({
                  type: 'add',
                  product: item,
                  size: item.oneSize ? undefined : 'M',
                  milk: item.hasMilk ? 'Integral' : undefined,
                })
              }
            />
          </View>
        )}
        ListEmptyComponent={
          <Text color={colors.muted} style={styles.empty}>
            {onlyFavorites
              ? 'Toque no coração de um café para guardar aqui.'
              : 'Nada encontrado no cardápio.'}
          </Text>
        }
      />

      <View style={[styles.tabs, { paddingBottom: insets.bottom + 14 }]}>
        <Tab
          icon="home"
          label="Início"
          active={!onlyFavorites}
          onPress={() => setOnlyFavorites(false)}
        />
        <Tab
          icon="heart"
          label="Favoritos"
          active={onlyFavorites}
          onPress={() => setOnlyFavorites(true)}
        />
        <Tab
          icon="bag-handle"
          label="Sacola"
          badge={count}
          onPress={() => navigation.navigate('Bag')}
        />
      </View>
    </View>
  );
}

type TabProps = {
  icon: 'home' | 'heart' | 'bag-handle';
  label: string;
  active?: boolean;
  badge?: number;
  onPress: () => void;
};

function Tab({ icon, label, active, badge, onPress }: TabProps) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.tab}
      accessibilityRole="tab"
      accessibilityLabel={label}
    >
      <Ionicons name={icon} size={24} color={active ? colors.caramel : '#A8A8A8'} />
      {active && <View style={styles.tabMark} />}
      {!!badge && (
        <View style={styles.badge}>
          <Text weight="bold" size={10} color={colors.white}>
            {badge}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  top: { paddingHorizontal: 30, paddingBottom: 96, gap: 4 },
  search: {
    marginTop: 22,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#3A3A3A',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  input: {
    flex: 1,
    color: colors.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    height: 52,
    outlineColor: 'transparent',
  },
  banner: {
    height: 140,
    marginHorizontal: 30,
    marginTop: -72,
    padding: 18,
    justifyContent: 'center',
  },
  bannerImage: { width: '100%', height: '100%', borderRadius: 16 },
  promo: {
    alignSelf: 'flex-start',
    backgroundColor: colors.promo,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 8,
  },
  bannerLine: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(28,28,28,0.78)',
    paddingHorizontal: 6,
  },
  chips: { paddingHorizontal: 30, paddingVertical: 20, gap: 8 },
  chip: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: colors.white,
    justifyContent: 'center',
  },
  chipOn: { backgroundColor: colors.caramel },
  results: { paddingHorizontal: 30, paddingVertical: 22 },
  columns: { paddingHorizontal: 30, gap: 14, marginBottom: 14 },
  cell: { flex: 1, maxWidth: '47.8%' },
  empty: { textAlign: 'center', paddingHorizontal: 40, paddingTop: 20 },
  tabs: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 20,
    paddingHorizontal: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    ...shadow,
  },
  tab: { width: 56, height: 40, alignItems: 'center' },
  tabMark: { width: 10, height: 5, borderRadius: 3, backgroundColor: colors.caramel, marginTop: 5 },
  badge: {
    position: 'absolute',
    top: -6,
    right: 6,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.promo,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
