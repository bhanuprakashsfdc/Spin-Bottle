import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { useGameStore } from '../store/gameStore';

interface BottleSpinnerProps {
  onSpinComplete?: () => void;
  isSpinning: boolean;
  selectedPlayerIndex: number;
  numberOfPlayers: number;
}

export const BottleSpinner: React.FC<BottleSpinnerProps> = ({
  onSpinComplete,
  isSpinning,
  selectedPlayerIndex,
  numberOfPlayers,
}) => {
  const theme = useGameStore((state) => state.theme);
  const rotation = useSharedValue(0);

  useEffect(() => {
    if (isSpinning) {
      // Calculate target angle for the selected player
      const anglePerPlayer = 360 / numberOfPlayers;
      // Add extra full rotations for dramatic effect (4-6 full spins)
      const extraRotations = 1440 + Math.random() * 720; // 4-6 full rotations
      const targetAngle = extraRotations + (selectedPlayerIndex * anglePerPlayer);
      
      // Animate with easing to simulate spinning
      rotation.value = withTiming(
        targetAngle,
        {
          duration: 3000,
          easing: Easing.bezier(0.2, 0.8, 0.2, 1),
        },
        (finished) => {
          if (finished && onSpinComplete) {
            runOnJS(onSpinComplete)();
          }
        }
      );
    } else {
      // Reset to nearest 0-360 for clean display
      rotation.value = rotation.value % 360;
    }
  }, [isSpinning]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }],
    };
  });

  return (
    <View style={styles.container}>
      {/* Arrow indicator at top */}
      <View style={[styles.arrow, { borderBottomColor: theme.colors.danger }]} />
      
      {/* Bottle container */}
      <View style={styles.bottleWrapper}>
        <Animated.View style={[styles.bottle, animatedStyle]}>
          {/* Bottle neck */}
          <View style={[styles.bottleNeck, { backgroundColor: theme.colors.primary }]}>
            <View style={[styles.bottleNeckInner, { backgroundColor: theme.colors.secondary }]} />
          </View>
          
          {/* Bottle body */}
          <View style={[styles.bottleBody, { backgroundColor: theme.colors.primary }]}>
            <View style={[styles.bottleLabel, { backgroundColor: theme.colors.card }]}>
              <Text style={[styles.bottleLabelText, { color: theme.colors.primary }]}>SPIN</Text>
            </View>
          </View>
          
          {/* Bottle base */}
          <View style={[styles.bottleBase, { backgroundColor: theme.colors.secondary }]} />
        </Animated.View>
      </View>
      
      {/* Center glow effect */}
      <View style={[styles.glow, { backgroundColor: theme.colors.primary + '30' }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 200,
    height: 280,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  arrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 15,
    borderRightWidth: 15,
    borderBottomWidth: 25,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginBottom: -5,
    zIndex: 10,
  },
  bottleWrapper: {
    width: 200,
    height: 250,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottle: {
    width: 140,
    height: 230,
    alignItems: 'center',
    position: 'relative',
  },
  bottleNeck: {
    width: 40,
    height: 50,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 5,
  },
  bottleNeckInner: {
    width: 30,
    height: 8,
    borderRadius: 4,
  },
  bottleBody: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -10,
  },
  bottleLabel: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottleLabelText: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  bottleBase: {
    width: 120,
    height: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -10,
  },
  glow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    zIndex: -1,
  },
});
