import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useGameStore } from '../store/gameStore';

export const AboutScreen: React.FC = () => {
  const theme = useGameStore((state) => state.theme);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View 
          entering={FadeInDown.duration(600).springify()}
          style={styles.headerContainer}
        >
          <Text style={styles.appIcon}>🎯</Text>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            Spin Bottle Lite
          </Text>
          <Text style={[styles.version, { color: theme.colors.textSecondary }]}>
            Version 1.0.0
          </Text>
        </Animated.View>

        <Animated.View 
          entering={FadeInDown.duration(600).delay(200).springify()}
          style={[styles.card, { backgroundColor: theme.colors.card }]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            About the App
          </Text>
          <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
            Spin Bottle Lite is a fun, interactive party game to play with friends and family. 
            Spin the bottle, get selected, and face exciting Truth or Dare challenges!
          </Text>
        </Animated.View>

        <Animated.View 
          entering={FadeInDown.duration(600).delay(300).springify()}
          style={[styles.card, { backgroundColor: theme.colors.card }]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            How to Play
          </Text>
          <View style={styles.stepList}>
            <View style={styles.step}>
              <Text style={[styles.stepNumber, { backgroundColor: theme.colors.primary }]}>1</Text>
              <Text style={[styles.stepText, { color: theme.colors.textSecondary }]}>
                Set up 2-12 players
              </Text>
            </View>
            <View style={styles.step}>
              <Text style={[styles.stepNumber, { backgroundColor: theme.colors.primary }]}>2</Text>
              <Text style={[styles.stepText, { color: theme.colors.textSecondary }]}>
                Tap "Spin" to spin the bottle
              </Text>
            </View>
            <View style={styles.step}>
              <Text style={[styles.stepNumber, { backgroundColor: theme.colors.primary }]}>3</Text>
              <Text style={[styles.stepText, { color: theme.colors.textSecondary }]}>
                When it stops, complete the Truth or Dare!
              </Text>
            </View>
          </View>
        </Animated.View>

        <Animated.View 
          entering={FadeInDown.duration(600).delay(400).springify()}
          style={[styles.card, { backgroundColor: theme.colors.card }]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Features
          </Text>
          <View style={styles.featureList}>
            <Text style={[styles.feature, { color: theme.colors.textSecondary }]}>
              🎲 Random player selection
            </Text>
            <Text style={[styles.feature, { color: theme.colors.textSecondary }]}>
              ✨ Smooth animations
            </Text>
            <Text style={[styles.feature, { color: theme.colors.textSecondary }]}>
              📱 Light + Dark mode
            </Text>
            <Text style={[styles.feature, { color: theme.colors.textSecondary }]}>
              🔊 Sound & vibration feedback
            </Text>
            <Text style={[styles.feature, { color: theme.colors.textSecondary }]}>
              📴 Works offline
            </Text>
          </View>
        </Animated.View>

        <Text style={[styles.footer, { color: theme.colors.textSecondary }]}>
          Made with ❤️ for fun parties!
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  headerContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  appIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  version: {
    fontSize: 14,
    marginTop: 4,
  },
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
  },
  stepList: {
    gap: 12,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    textAlign: 'center',
    lineHeight: 28,
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  stepText: {
    fontSize: 15,
    flex: 1,
  },
  featureList: {
    gap: 10,
  },
  feature: {
    fontSize: 15,
  },
  footer: {
    textAlign: 'center',
    fontSize: 14,
    marginTop: 20,
  },
});
