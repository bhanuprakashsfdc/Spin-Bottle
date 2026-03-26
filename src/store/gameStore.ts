import { create } from 'zustand';
import { Player, Prompt } from '../types';
import { ALL_PROMPTS, APP_CONSTANTS, lightTheme, darkTheme } from '../constants';
import { Theme } from '../types';

interface GameStore {
  // State
  numberOfPlayers: number;
  players: Player[];
  selectedPlayer: Player | null;
  currentPrompt: Prompt | null;
  isSpinning: boolean;
  isDarkMode: boolean;
  theme: Theme;
  
  // Actions
  setNumberOfPlayers: (count: number) => void;
  initializePlayers: (count: number) => void;
  updatePlayerName: (id: number, name: string) => void;
  setSelectedPlayer: (player: Player | null) => void;
  setCurrentPrompt: (prompt: Prompt | null) => void;
  setIsSpinning: (spinning: boolean) => void;
  toggleDarkMode: () => void;
  spin: () => Player;
  resetGame: () => void;
}

const getRandomPrompt = (): Prompt => {
  const randomIndex = Math.floor(Math.random() * ALL_PROMPTS.length);
  return ALL_PROMPTS[randomIndex];
};

const createDefaultPlayers = (count: number): Player[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `${APP_CONSTANTS.DEFAULT_PLAYER_NAME} ${i + 1}`,
  }));
};

export const useGameStore = create<GameStore>((set, get) => ({
  // Initial state
  numberOfPlayers: APP_CONSTANTS.MIN_PLAYERS,
  players: createDefaultPlayers(APP_CONSTANTS.MIN_PLAYERS),
  selectedPlayer: null,
  currentPrompt: null,
  isSpinning: false,
  isDarkMode: false,
  theme: lightTheme,
  
  // Actions
  setNumberOfPlayers: (count: number) => {
    const validCount = Math.max(APP_CONSTANTS.MIN_PLAYERS, Math.min(APP_CONSTANTS.MAX_PLAYERS, count));
    set({ 
      numberOfPlayers: validCount,
      players: createDefaultPlayers(validCount),
    });
  },
  
  initializePlayers: (count: number) => {
    set({ 
      numberOfPlayers: count,
      players: createDefaultPlayers(count),
      selectedPlayer: null,
      currentPrompt: null,
    });
  },
  
  updatePlayerName: (id: number, name: string) => {
    set((state) => ({
      players: state.players.map((p) => 
        p.id === id ? { ...p, name } : p
      ),
    }));
  },
  
  setSelectedPlayer: (player: Player | null) => {
    set({ selectedPlayer: player });
  },
  
  setCurrentPrompt: (prompt: Prompt | null) => {
    set({ currentPrompt: prompt });
  },
  
  setIsSpinning: (spinning: boolean) => {
    set({ isSpinning: spinning });
  },
  
  toggleDarkMode: () => {
    set((state) => ({
      isDarkMode: !state.isDarkMode,
      theme: !state.isDarkMode ? darkTheme : lightTheme,
    }));
  },
  
  spin: () => {
    const { players } = get();
    const randomIndex = Math.floor(Math.random() * players.length);
    const selectedPlayer = players[randomIndex];
    const prompt = getRandomPrompt();
    
    set({ selectedPlayer, currentPrompt: prompt });
    return selectedPlayer;
  },
  
  resetGame: () => {
    set({
      selectedPlayer: null,
      currentPrompt: null,
      isSpinning: false,
    });
  },
}));
