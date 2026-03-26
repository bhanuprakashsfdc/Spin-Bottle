// Player type
export interface Player {
  id: number;
  name: string;
}

// Truth/Dare prompt type
export interface Prompt {
  type: 'truth' | 'dare';
  text: string;
}

// Game state type
export interface GameState {
  numberOfPlayers: number;
  players: Player[];
  selectedPlayer: Player | null;
  currentPrompt: Prompt | null;
  isSpinning: boolean;
  isDarkMode: boolean;
}

// Navigation types
export type RootStackParamList = {
  Onboarding: undefined;
  PlayerSetup: { numberOfPlayers: number };
  Main: undefined;
};

export type BottomTabParamList = {
  Game: undefined;
  About: undefined;
  RateUs: undefined;
};

// Theme type
export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    card: string;
    text: string;
    textSecondary: string;
    accent: string;
    success: string;
    danger: string;
    border: string;
  };
}
