import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useGameStore } from '../store/gameStore';
import { APP_CONSTANTS } from '../constants';

interface NumberSelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export const NumberSelector: React.FC<NumberSelectorProps> = ({
  value,
  onChange,
  min = APP_CONSTANTS.MIN_PLAYERS,
  max = APP_CONSTANTS.MAX_PLAYERS,
}) => {
  const theme = useGameStore((state) => state.theme);

  const handleDecrement = () => {
    if (value > min) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (value < max) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onChange(value + 1);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: theme.colors.card, borderColor: theme.colors.border },
          value <= min && styles.disabled,
        ]}
        onPress={handleDecrement}
        disabled={value <= min}
        activeOpacity={0.7}
      >
        <Text style={[styles.buttonText, { color: value <= min ? theme.colors.textSecondary : theme.colors.primary }]}>
          −
        </Text>
      </TouchableOpacity>

      <View style={[styles.valueContainer, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={[styles.valueText, { color: theme.colors.text }]}>{value}</Text>
      </View>

      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: theme.colors.card, borderColor: theme.colors.border },
          value >= max && styles.disabled,
        ]}
        onPress={handleIncrement}
        disabled={value >= max}
        activeOpacity={0.7}
      >
        <Text style={[styles.buttonText, { color: value >= max ? theme.colors.textSecondary : theme.colors.primary }]}>
          +
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 28,
    fontWeight: '600',
  },
  valueContainer: {
    width: 80,
    height: 80,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueText: {
    fontSize: 36,
    fontWeight: '700',
  },
  disabled: {
    opacity: 0.5,
  },
});
