import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { Button } from '../components';
import { useGameStore } from '../store/gameStore';
import { RootStackParamList } from '../types';
import { PLAYER_COLORS, APP_CONSTANTS } from '../constants';

type PlayerSetupScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'PlayerSetup'>;
  route: RouteProp<RootStackParamList, 'PlayerSetup'>;
};

export const PlayerSetupScreen: React.FC<PlayerSetupScreenProps> = ({ navigation, route }) => {
  const { numberOfPlayers } = route.params;
  const theme = useGameStore((state) => state.theme);
  const updatePlayerName = useGameStore((state) => state.updatePlayerName);
  const initializePlayers = useGameStore((state) => state.initializePlayers);
  
  const [playerNames, setPlayerNames] = useState<string[]>(
    Array.from({ length: numberOfPlayers }, (_, i) => `${APP_CONSTANTS.DEFAULT_PLAYER_NAME} ${i + 1}`)
  );

  const handleNameChange = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const handleSubmit = () => {
    initializePlayers(numberOfPlayers);
    playerNames.forEach((name, index) => {
      updatePlayerName(index + 1, name);
    });
    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' }],
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Animated.View 
        entering={FadeInDown.duration(600).springify()}
        style={styles.headerContainer}
      >
        <Text style={[styles.title, { color: theme.colors.text }]}>
          Player Setup
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          {numberOfPlayers} players ready to spin!
        </Text>
      </Animated.View>

      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.playersGrid}>
          {playerNames.map((name, index) => (
            <Animated.View
              key={index}
              entering={FadeInRight.duration(400).delay(index * 80).springify()}
              style={styles.playerInputContainer}
            >
              <View 
                style={[
                  styles.playerAvatar, 
                  { backgroundColor: PLAYER_COLORS[index % PLAYER_COLORS.length] }
                ]}
              >
                <Text style={styles.playerInitial}>
                  {name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <TextInput
                style={[
                  styles.nameInput,
                  { 
                    backgroundColor: theme.colors.card,
                    borderColor: theme.colors.border,
                    color: theme.colors.text 
                  }
                ]}
                value={name}
                onChangeText={(text) => handleNameChange(index, text)}
                placeholder={`Player ${index + 1}`}
                placeholderTextColor={theme.colors.textSecondary}
                maxLength={20}
              />
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      <Animated.View 
        entering={FadeInDown.duration(600).delay(400).springify()}
        style={styles.buttonContainer}
      >
        <Button 
          title="Start Game" 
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
    paddingVertical: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  playersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  playerInputContainer: {
    width: '42%',
    alignItems: 'center',
    gap: 8,
  },
  playerAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerInitial: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
  nameInput: {
    width: '100%',
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '500',
  },
  buttonContainer: {
    paddingBottom: 24,
    paddingTop: 8,
  },
  button: {
    width: '100%',
  },
});
