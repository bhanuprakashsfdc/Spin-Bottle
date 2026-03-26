import { Theme, Prompt } from '../types';

// Truth questions (25+)
export const TRUTH_PROMPTS: Prompt[] = [
  { type: 'truth', text: 'What is your biggest fear?' },
  { type: 'truth', text: 'What is your most embarrassing moment?' },
  { type: 'truth', text: 'What is your secret talent?' },
  { type: 'truth', text: 'Who is your secret crush?' },
  { type: 'truth', text: 'What is the most childish thing you still do?' },
  { type: 'truth', text: 'What is your biggest regret?' },
  { type: 'truth', text: 'What is the most trouble you ever got into?' },
  { type: 'truth', text: 'What is your guilty pleasure?' },
  { type: 'truth', text: 'What is a lie you tell often?' },
  { type: 'truth', text: 'What is your worst habit?' },
  { type: 'truth', text: 'Who was your first love?' },
  { type: 'truth', text: 'What is the craziest thing on your bucket list?' },
  { type: 'truth', text: 'What is something you would never admit to your parents?' },
  { type: 'truth', text: 'What is your most unpopular opinion?' },
  { type: 'truth', text: 'What is the biggest lie you ever told?' },
  { type: 'truth', text: 'What is your most prized possession?' },
  { type: 'truth', text: 'What is the weirdest dream you have ever had?' },
  { type: 'truth', text: 'What is something you pretend to understand but dont?' },
  { type: 'truth', text: 'Who in this room would you trust with your life?' },
  { type: 'truth', text: 'What is the most money you have ever spent in one day?' },
  { type: 'truth', text: 'What is your hidden talent?' },
  { type: 'truth', text: 'What is the last thing you searched on your phone?' },
  { type: 'truth', text: 'What is your biggest pet peeve about your best friend?' },
  { type: 'truth', text: 'Have you ever kept a secret from your best friend?' },
  { type: 'truth', text: 'What is something you have never told anyone in this room?' },
];

// Dare challenges (25+)
export const DARE_PROMPTS: Prompt[] = [
  { type: 'dare', text: 'Do 10 pushups' },
  { type: 'dare', text: 'Sing the chorus of your favorite song' },
  { type: 'dare', text: 'Dance without music for 30 seconds' },
  { type: 'dare', text: 'Let someone post anything on your social media' },
  { type: 'dare', text: 'Call your crush and hang up' },
  { type: 'dare', text: 'Do your best impression of another player' },
  { type: 'dare', text: 'Talk with your tongue sticking out for 1 minute' },
  { type: 'dare', text: 'Let the group style your hair' },
  { type: 'dare', text: 'Eat a spoonful of hot sauce' },
  { type: 'dare', text: 'Do your best celebrity impression' },
  { type: 'dare', text: 'Let someone draw a mustache on your face' },
  { type: 'dare', text: 'Text your ex "I miss you"' },
  { type: 'dare', text: 'Do a dramatic reading of the last text you sent' },
  { type: 'dare', text: 'Let the group give you a new nickname' },
  { type: 'dare', text: 'Hold a plank for 30 seconds' },
  { type: 'dare', text: 'Do your best dance move' },
  { type: 'dare', text: 'Sing a song chosen by the group' },
  { type: 'dare', text: 'Let someone tickle you for 30 seconds' },
  { type: 'dare', text: 'Do a handstand against the wall' },
  { type: 'dare', text: 'Speak in an accent for the next 3 rounds' },
  { type: 'dare', text: 'Let the person to your right style your hair' },
  { type: 'dare', text: 'Do 20 jumping jacks' },
  { type: 'dare', text: 'Show the last photo in your camera roll' },
  { type: 'dare', text: 'Try to juggle 3 items for 30 seconds' },
  { type: 'dare', text: 'Do your best impression of a chicken' },
];

// All prompts combined
export const ALL_PROMPTS: Prompt[] = [...TRUTH_PROMPTS, ...DARE_PROMPTS];

// Light theme colors
export const lightTheme: Theme = {
  colors: {
    primary: '#6366F1',
    secondary: '#8B5CF6',
    background: '#F8FAFC',
    card: '#FFFFFF',
    text: '#1E293B',
    textSecondary: '#64748B',
    accent: '#F472B6',
    success: '#22C55E',
    danger: '#EF4444',
    border: '#E2E8F0',
  },
};

// Dark theme colors
export const darkTheme: Theme = {
  colors: {
    primary: '#818CF8',
    secondary: '#A78BFA',
    background: '#0F172A',
    card: '#1E293B',
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    accent: '#F472B6',
    success: '#22C55E',
    danger: '#EF4444',
    border: '#334155',
  },
};

// Player colors for circular layout
export const PLAYER_COLORS: string[] = [
  '#EF4444', // Red
  '#F97316', // Orange
  '#F59E0B', // Amber
  '#84CC16', // Lime
  '#22C55E', // Green
  '#14B8A6', // Teal
  '#06B6D4', // Cyan
  '#3B82F6', // Blue
  '#6366F1', // Indigo
  '#8B5CF6', // Violet
  '#A855F7', // Purple
  '#EC4899', // Pink
];

// App constants
export const APP_CONSTANTS = {
  MIN_PLAYERS: 2,
  MAX_PLAYERS: 12,
  SPIN_DURATION: 3000, // 3 seconds
  DEFAULT_PLAYER_NAME: 'Player',
};
