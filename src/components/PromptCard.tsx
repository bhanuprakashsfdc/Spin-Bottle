import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useGameStore } from '../store/gameStore';
import { Prompt } from '../types';

interface PromptCardProps {
  playerName: string;
  prompt: Prompt;
}

export const PromptCard: React.FC<PromptCardProps> = ({ playerName, prompt }) => {
  const theme = useGameStore((state) => state.theme);
  const isTruth = prompt.type === 'truth';
  
  return (
    <Animated.View
      entering={FadeInDown.duration(500).springify()}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.card,
          borderColor: isTruth ? theme.colors.primary : theme.colors.accent,
        },
      ]}
    >
      <View style={[styles.header, { backgroundColor: isTruth ? theme.colors.primary : theme.colors.accent }]}>
        <Text style={styles.headerText}>
          {isTruth ? 'TRUTH' : 'DARE'}
        </Text>
      </View>
      
      <View style={styles.content}>
        <Text style={[styles.playerName, { color: theme.colors.text }]}>
          {playerName} →
        </Text>
        <Text style={[styles.promptText, { color: theme.colors.text }]}>
          {prompt.text}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 2,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginHorizontal: 16,
  },
  header: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2,
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  playerName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  promptText: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});
