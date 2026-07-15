export interface CardType {
  id: string;
  content: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export type GameTheme = 'emojis' | 'animals' | 'numbers' | 'tech';

export type DifficultyLevel = 'easy' | 'hard'; // easy = 4x4 (16 cards), hard = 6x6 (36 cards)
