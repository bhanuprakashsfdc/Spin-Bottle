import React, { useState, useCallback, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Dimensions, TouchableOpacity } from 'react-native';
import { Audio } from 'expo-av';
import * as Haptics from 'expo-haptics';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { BottleSpinner, Button, PlayerCard, PromptCard } from '../components';
import { useGameStore } from '../store/gameStore';
import { Player } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const GameScreen: React.FC = () => {
  const theme = useGameStore((state) => state.theme);
  const players = useGameStore((state) => state.players);
  const selectedPlayer = useGameStore((state) => state.selectedPlayer);
  const currentPrompt = useGameStore((state) => state.currentPrompt);
  const isSpinning = useGameStore((state) => state.isSpinning);
  const setSelectedPlayer = useGameStore((state) => state.setSelectedPlayer);
  const setCurrentPrompt = useGameStore((state) => state.setCurrentPrompt);
  const setIsSpinning = useGameStore((state) => state.setIsSpinning);
  const spin = useGameStore((state) => state.spin);
  const resetGame = useGameStore((state) => state.resetGame);
  
  const [selectedPlayerIndex, setSelectedPlayerIndex] = useState(0);
  const soundRef = useRef<Audio.Sound | null>(null);
  const successSoundRef = useRef<Audio.Sound | null>(null);

  // Initialize audio
  useEffect(() => {
    const initAudio = async () => {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
        });
      } catch (error) {
        console.log('Audio initialization error:', error);
      }
    };
    initAudio();

    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
      if (successSoundRef.current) {
        successSoundRef.current.unloadAsync();
      }
    };
  }, []);

  const playSpinSound = async () => {
    try {
      // Using a simple approach - we'll skip the sound for now and rely on haptics
      // In production, you'd add actual sound files
    } catch (error) {
      console.log('Spin sound error:', error);
    }
  };

  const playSuccessSound = async () => {
    try {
      // Using a simple approach - we'll skip the sound for now and rely on haptics
      // In production, you'd add actual sound files
    } catch (error) {
      console.log('Success sound error:', error);
    }
  };

  const handleSpin = useCallback(async () => {
    if (isSpinning) return;

    // Reset previous selection
    setSelectedPlayer(null);
    setCurrentPrompt(null);
    
    // Start spinning
    setIsSpinning(true);
    
    // Light haptic feedback
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Play spin sound
    await playSpinSound();

    // Determine the target player
    const targetIndex = Math.floor(Math.random() * players.length);
    setSelectedPlayerIndex(targetIndex);
  }, [isSpinning, players.length]);

  const handleSpinComplete = useCallback(async () => {
    // Strong haptic feedback when spin stops
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    // Play success sound
    await playSuccessSound();

    // Set the selected player and get random prompt
    const result = spin();
    setSelectedPlayer(result);
    
    setIsSpinning(false);
  }, [spin]);

  const handleReset = useCallback(() => {
    resetGame();
    setSelectedPlayerIndex(0);
  }, [resetGame]);

  // Calculate player positions in a circle
  const getPlayerPosition = (index: number, total: number) => {
    const angle = (index * 2 * Math.PI) / total - Math.PI / 2;
    const radius = SCREEN_WIDTH * 0.38;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    return { x, y };
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Spin Bottle</Text>
        <TouchableOpacity 
          onPress={() => useGameStore.getState().toggleDarkMode()}
          style={[styles.themeToggle, { backgroundColor: theme.colors.card }]}
        >
          <Text style={styles.themeIcon}>🌓</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.gameArea}>
        {/* Players arranged in circle */}
        <View style={styles.playersCircle}>
          {players.map((player, index) => {
            const pos = getPlayerPosition(index, players.length);
            return (
              <Animated.View
                key={player.id}
                entering={ZoomIn.duration(400).delay(index * 50)}
                style={[
                  styles.playerPosition,
                  {
                    transform: [
                      { translateX: pos.x + SCREEN_WIDTH / 2 - 40 },
                      { translateY: pos.y + 120 },
                    ],
                  },
                ]}
              >
                <PlayerCard
                  player={player}
                  isSelected={selectedPlayer?.id === player.id}
                  size="small"
                />
              </Animated.View>
            );
          })}
        </View>

        {/* Bottle in center */}
        <View style={styles.bottleContainer}>
          <BottleSpinner
            isSpinning={isSpinning}
            selectedPlayerIndex={selectedPlayerIndex}
            numberOfPlayers={players.length}
            onSpinComplete={handleSpinComplete}
          />
        </View>
      </View>

      {/* Result area */}
      <View style={styles.resultArea}>
        {currentPrompt && selectedPlayer ? (
          <Animated.View entering={FadeIn.duration(500)} style={styles.resultContainer}>
            <PromptCard 
              playerName={selectedPlayer.name}
              prompt={currentPrompt}
            />
            <View style={styles.buttonRow}>
              <Button 
                title="Spin Again" 
                onPress={handleSpin}
                disabled={isSpinning}
                style={styles.actionButton}
              />
            </View>
          </Animated.View>
        ) : (
          <View style={styles.spinButtonContainer}>
            <Button 
              title={isSpinning ? 'Spinning...' : '🎯 SPIN'} 
              onPress={handleSpin}
              disabled={isSpinning}
              size="large"
              style={styles.spinButton}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  themeToggle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeIcon: {
    fontSize: 20,
  },
  gameArea: {
    flex: 1,
    position: 'relative',
  },
  playersCircle: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerPosition: {
    position: 'absolute',
  },
  bottleContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -140,
    marginLeft: -100,
  },
  resultArea: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  resultContainer: {
    gap: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    maxWidth: 200,
  },
  spinButtonContainer: {
    paddingHorizontal: 16,
  },
  spinButton: {
    width: '100%',
  },
});
