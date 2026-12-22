# Coffee House

App de cafeteria feito em React Native. Dá para escolher o café, ajustar tamanho e leite, pedir para entrega ou retirada e acompanhar o pedido no mapa.

![Telas do app](docs/telas.jpg)

O design é de 2023. A versão em código veio depois, a partir das telas do Figma.

## O que funciona

- Busca no cardápio (com ou sem acento), categorias e favoritos
- Tamanho e tipo de leite mudando o preço na hora
- Promoção "compre um, leve outro" nos cappuccinos
- Sacola com entrega ou retirada, endereço e observação
- Acompanhamento do pedido, com o entregador andando no mapa

## Rodando

Precisa do Node e do app Expo Go no celular (ou um emulador).

```bash
npm install
npx expo start
```

Para abrir no navegador, aperte `w`.

## Organização

```
App.tsx            navegação
src/
  screens/         Splash, Home, Details, Bag e Tracking
  components/
  cart.tsx         sacola, promoção e totais
  data.ts          cardápio
  theme.ts         cores e fontes
```

Expo, TypeScript, React Navigation e react-native-svg. Não tem servidor nem pagamento: o cardápio é de exemplo e o pedido inteiro passa em 40 segundos para dar para ver todas as etapas.

## Falta fazer

- Guardar a sacola e os favoritos ao fechar o app
- Login e histórico de pedidos
- Notificação quando o pedido sair

---

Design e desenvolvimento por [Thiago Santos](https://thiago-santos-portfolio.vercel.app/).
