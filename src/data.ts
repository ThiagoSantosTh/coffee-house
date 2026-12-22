import type { ImageSourcePropType } from 'react-native';

export type Category = 'Cappuccino' | 'Café' | 'Chocolate' | 'Cookies';
export type Size = 'S' | 'M' | 'L';
export type Milk = 'Integral' | 'Sem lactose' | 'Aveia';

export type Product = {
  id: string;
  name: string;
  detail: string;
  category: Category;
  price: number;
  rating: number;
  reviews: number;
  image?: ImageSourcePropType;
  about: string;
  hasMilk?: boolean;
  oneSize?: boolean;
};

export const CATEGORIES: Category[] = ['Cappuccino', 'Café', 'Chocolate', 'Cookies'];
export const SIZES: Size[] = ['S', 'M', 'L'];
export const MILKS: Milk[] = ['Integral', 'Sem lactose', 'Aveia'];

// o preço do cardápio é o do tamanho M
export const SIZE_EXTRA: Record<Size, number> = { S: -4, M: 0, L: 5 };
export const MILK_EXTRA: Record<Milk, number> = { Integral: 0, 'Sem lactose': 1.5, Aveia: 3 };

export const DELIVERY_FEE = 15.5;
export const DELIVERY_FEE_PROMO = 1;

export const PRODUCTS: Product[] = [
  {
    id: 'cap-canela',
    name: 'Cappuccino',
    detail: 'Com canela',
    category: 'Cappuccino',
    price: 24.53,
    rating: 4.9,
    reviews: 425,
    hasMilk: true,
    image: require('../assets/images/cappuccino.jpg'),
    about:
      'Café expresso com leite vaporizado e uma camada alta de espuma, finalizado com canela em pó. Tem cerca de 150 ml no tamanho M: 25 ml de expresso, 85 ml de leite e o resto é espuma.',
  },
  {
    id: 'cap-chocolate',
    name: 'Cappuccino',
    detail: 'Com chocolate',
    category: 'Cappuccino',
    price: 24.53,
    rating: 4.8,
    reviews: 312,
    hasMilk: true,
    image: require('../assets/images/mocha.jpg'),
    about:
      'A mesma base do cappuccino da casa, com raspas de chocolate meio amargo por cima. Fica um pouco mais doce sem precisar de açúcar.',
  },
  {
    id: 'cap-baunilha',
    name: 'Cappuccino',
    detail: 'Com baunilha',
    category: 'Cappuccino',
    price: 25.9,
    rating: 4.6,
    reviews: 128,
    hasMilk: true,
    image: require('../assets/images/flat-white.jpg'),
    about:
      'Expresso, leite vaporizado e um toque de baunilha. A espuma é mais fina que a do tradicional.',
  },
  {
    id: 'latte',
    name: 'Latte',
    detail: 'Expresso com leite',
    category: 'Café',
    price: 19.9,
    rating: 4.7,
    reviews: 204,
    hasMilk: true,
    image: require('../assets/images/latte.jpg'),
    about: 'Mais leite e menos espuma que o cappuccino. Bom para quem quer um café suave.',
  },
  {
    id: 'expresso',
    name: 'Expresso',
    detail: 'Grão da casa',
    category: 'Café',
    price: 9.5,
    rating: 4.9,
    reviews: 530,
    image: require('../assets/images/splash.jpg'),
    about: 'Extração curta do grão torrado na casa, com notas de castanha e caramelo.',
  },
  {
    id: 'chocolate-quente',
    name: 'Chocolate quente',
    detail: 'Cacau 50%',
    category: 'Chocolate',
    price: 21.9,
    rating: 4.8,
    reviews: 176,
    hasMilk: true,
    about: 'Leite cremoso com cacau 50%. Encorpado e pouco doce.',
  },
  {
    id: 'cookie-gotas',
    name: 'Cookie',
    detail: 'Gotas de chocolate',
    category: 'Cookies',
    price: 12,
    rating: 4.7,
    reviews: 98,
    oneSize: true,
    about: 'Assado todo dia de manhã. Casquinha firme por fora e macio no meio.',
  },
  {
    id: 'cookie-aveia',
    name: 'Cookie',
    detail: 'Aveia e banana',
    category: 'Cookies',
    price: 11.5,
    rating: 4.5,
    reviews: 61,
    oneSize: true,
    about: 'Adoçado só com banana madura. Vai bem com o expresso.',
  },
];

export const brl = (value: number) => `R$ ${value.toFixed(2).replace('.', ',')}`;
