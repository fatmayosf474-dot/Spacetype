
export enum Language {
  ARABIC = 'ar',
  ENGLISH = 'en',
  MIXED = 'mixed'
}

export enum GameMode {
  TRAINING = 'training',
  CHALLENGE = 'challenge',
  SURVIVAL = 'survival'
}

export interface WordInstance {
  id: string;
  text: string;
  x: number;
  y: number;
  speed: number;
  isDead: boolean;
  isCorrecting: boolean;
}

export interface GameState {
  score: number;
  wpm: number;
  accuracy: number;
  level: number;
  health: number;
  wordsDestroyed: number;
  totalKeystrokes: number;
  correctKeystrokes: number;
  isPlaying: boolean;
  isGameOver: boolean;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  velocity: { x: number; y: number };
  life: number;
}
