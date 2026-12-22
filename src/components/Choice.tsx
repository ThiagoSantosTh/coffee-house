import { Pressable, StyleSheet, View } from 'react-native';
import { colors } from '../theme';
import { Text } from './Text';

type Props<T extends string> = {
  title: string;
  options: T[];
  value: T;
  onChange: (v: T) => void;
  hint?: (v: T) => string | undefined;
};

export function Choice<T extends string>({ title, options, value, onChange, hint }: Props<T>) {
  return (
    <View style={styles.block}>
      <Text weight="semi" size={16}>
        {title}
      </Text>
      <View style={styles.row} accessibilityRole="radiogroup">
        {options.map(option => {
          const selected = option === value;
          return (
            <Pressable
              key={option}
              onPress={() => onChange(option)}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              style={[styles.option, selected && styles.selected]}
            >
              <Text size={13} color={selected ? colors.caramel : colors.ink}>
                {option}
              </Text>
              {hint?.(option) && (
                <Text size={10} color={colors.muted}>
                  {hint(option)}
                </Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { gap: 12 },
  row: { flexDirection: 'row', gap: 10 },
  option: {
    flex: 1,
    minHeight: 46,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DEDEDE',
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: { borderColor: colors.caramel, backgroundColor: '#FFF5EE' },
});
