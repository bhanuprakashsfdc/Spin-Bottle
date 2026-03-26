import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Button, NumberSelector } from '../components';
import { useGameStore } from '../store/gameStore';
import { RootStackParamList } from '../types';

type OnboardingScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
};

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ navigation }) => {
  const theme = useGameStore((state) => state.theme);
  const setNumberOfPlayers = useGameStore((state) => state.setNumberOfPlayers);
  const [playerCount, setPlayerCount] = useState(4);

  const handleSubmit = () => {
    setNumberOfPlayers(playerCount);
    navigation.navigate('PlayerSetup', { numberOfPlayers: playerCount });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Animated.View 
        entering={FadeInDown.duration(800).springify()}
        style={styles.headerContainer}
      >
        <Text style={[styles.title, { color: theme.colors.text }]}>
          Welcome to Spin Bottle
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          🎲 Let's spin and enjoy!
        </Text>
      </Animated.View>

      <Animated.View 
        entering={FadeInUp.duration(800).delay(200).springify()}
        style={styles.contentContainer}
      >
        <Text style={[styles.label, { color: theme.colors.text }]}>
          How many players?
        </Text>
        
        <NumberSelector 
          value={playerCount}
          onChange={setPlayerCount}
          min={2}
          max={12}
        />
        
        <Text style={[styles.helperText, { color: theme.colors.textSecondary }]}>
          Select 2 to 12 players
        </Text>
      </Animated.View>

      <Animated.View 
        entering={FadeInUp.duration(800).delay(400).springify()}
        style={styles.buttonContainer}
      >
        <Button 
          title="Continue" 
          onPress={handleSubmit}
          size="large"
          style={styles.button}
        />
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  headerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 24,
  },
  label: {
    fontSize: 20,
    fontWeight: '600',
  },
  helperText: {
    fontSize: 14,
    marginTop: 8,
  },
  buttonContainer: {
    paddingBottom: 32,
  },
  button: {
    width: '100%',
  },
});
