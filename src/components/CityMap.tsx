import Svg, { Circle, G, Line, Path, Polygon } from 'react-native-svg';
import { colors } from '../theme';

type Point = [number, number];

const WIDTH = 375;
const HEIGHT = 520;

// malha de ruas inclinada: cada cruzamento é (coluna, linha)
const crossing = (col: number, row: number): Point => [
  col * 58 + row * 11 - 60,
  row * 56 + col * 9 - 40,
];

const STREETS = [
  ...Array.from({ length: 10 }, (_, col) => [crossing(col, -1), crossing(col, 11)]),
  ...Array.from({ length: 12 }, (_, row) => [crossing(-2, row), crossing(9, row)]),
];
const AVENUES = [
  [crossing(-2, 5), crossing(9, 5)],
  [crossing(2, -1), crossing(2, 11)],
];
const PARKS = [
  [crossing(4, 2), crossing(5, 2), crossing(5, 3), crossing(4, 3)],
  [crossing(1, 7), crossing(2, 7), crossing(2, 8), crossing(1, 8)],
];

// da loja até o cliente, sempre por cruzamentos
const ROUTE = [crossing(2, 7), crossing(2, 5), crossing(4, 5), crossing(4, 3), crossing(5, 3)];
const lengths = ROUTE.slice(1).map(([x, y], i) => Math.hypot(x - ROUTE[i][0], y - ROUTE[i][1]));
const routeLength = lengths.reduce((a, b) => a + b, 0);

function pointAt(progress: number): Point {
  let left = progress * routeLength;
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i]) {
      const t = left / lengths[i];
      const [x0, y0] = ROUTE[i];
      const [x1, y1] = ROUTE[i + 1];
      return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
    }
    left -= lengths[i];
  }
  return ROUTE[ROUTE.length - 1];
}

const street = ([[x1, y1], [x2, y2]]: Point[], width: number, key: string) => (
  <Line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeWidth={width} />
);

/** `progress` vai de 0 (loja) a 1 (cliente). Sem ele, mostra só a loja. */
export function CityMap({ progress }: { progress?: number }) {
  const [x, y] = pointAt(progress ?? 0);
  const [endX, endY] = ROUTE[ROUTE.length - 1];
  return (
    <Svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
    >
      {PARKS.map((p, i) => (
        <Polygon key={i} points={p.map(c => c.join(',')).join(' ')} fill="#DDEBDD" />
      ))}
      {STREETS.map((s, i) => street(s, 7, `s${i}`))}
      {AVENUES.map((s, i) => street(s, 14, `a${i}`))}
      {progress !== undefined && (
        <G>
          <Path
            d={`M${ROUTE.map(p => p.join(' ')).join(' L')}`}
            stroke={colors.caramel}
            strokeWidth={4}
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
          />
          <Circle cx={endX} cy={endY} r={9} fill={colors.roast} stroke="#fff" strokeWidth={3} />
        </G>
      )}
      <Circle cx={x} cy={y} r={15} fill="#fff" />
      <Circle cx={x} cy={y} r={8} fill={colors.caramel} />
    </Svg>
  );
}
