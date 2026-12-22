import { Text as RNText, type TextProps } from 'react-native';
import { colors, fonts } from '../theme';

type Props = TextProps & { weight?: keyof typeof fonts; size?: number; color?: string };

export function Text({
  weight = 'regular',
  size = 14,
  color = colors.ink,
  style,
  ...props
}: Props) {
  return (
    <RNText {...props} style={[{ fontFamily: fonts[weight], fontSize: size, color }, style]} />
  );
}
