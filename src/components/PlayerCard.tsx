import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { useGameStore } from '../store/gameStore';
import { Player } from '../types';
import { PLAYER_COLORS } from '../constants';

interface PlayerCardProps {
  player: Player;
  isSelected: boolean;
  onPress?: () => void;
  size?: 'small' | 'medium' | 'large';
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const PlayerCard: React.FC<PlayerCardProps> = ({
  player,
  isSelected,
  onPress,
  size = 'medium',
}) => {
  const theme = useGameStore((state) => state.theme);
  const playerColor = PLAYER_COLORS[(player.id - 1) % PLAYER_COLORS.length];

  const getSize = () => {
    switch (size) {
      case 'small':
        return 50;
      case 'medium':
        return 70;
      case 'large':
        return 90;
      default:
        return 70;
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'small':
        return 12;
      case 'medium':
        return 14;
      case 'large':
        return 16;
      default:
        return 14;
    }
  };

  const avatarSize = getSize();
  const fontSize = getFontSize();

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: withSpring(isSelected ? 1.15 : 1) },
      ],
      shadowOpacity: withTiming(isSelected ? 0.5 : 0.2),
    };
  });

  return (
    <AnimatedTouchable
      style={[
        styles.container,
        {
          width: avatarSize + 16,
          height: avatarSize + 16,
        },
        animatedStyle,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View
        style={[
          styles.avatar,
          {
            width: avatarSize,
            height: avatarSize,
            borderRadius: avatarSize / 2,
            backgroundColor: playerColor,
            borderColor: isSelected ? theme.colors.accent : 'transparent',
            shadowColor: isSelected ? theme.colors.accent : '#000',
          },
        ]}
      >
        <Text style={[styles.initial, { fontSize: fontSize + 8 }]}>
          {player.name.charAt(0).toUpperCase()}
        </Text>
      </View>
      <Text
        style={[
          styles.name,
          { color: theme.colors.text, fontSize },
          isSelected && { fontWeight: '700', color: theme.colors.accent },
        ]}
        numberOfLines={1}
      >
        {player.name}
      </Text>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
  },
  initial: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  name: {
    marginTop: 4,
    textAlign: 'center',
    fontWeight: '500',
  },
});
