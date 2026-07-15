'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { CardType, GameTheme, DifficultyLevel } from '../types/game';

const THEME_DATA: Record<GameTheme, string[]> = {
  emojis: ['🎮', '🚀', '🧠', '👾', '🌈', '🍕', '🐱', '🦄', '🥑', '🍩', '🎸', '🎨', '✈️', '🏆', '💎', '🔑', '🦊', '🐼'],
  animals: ['🐶', '🐱', '🦁', '🐯', '🦊', '🐻', '🐼', '🐨', '🐙', '🐵', '🐸', '🐹', '🦖', '🦄', '🐬', '🐝', '🦉', '🐠'],
  numbers: ['10', '21', '33', '42', '57', '69', '77', '88', '99', '11', '22', '44', '55', '66', '80', '90', '95', '100'],
  tech: ['💻', '⚡', '⚙️', '🛡️', '📡', '💾', '🌐', '🔋', '🔌', '📊', '🔗', '🔒', '🔍', '📂', '🧪', '🤖', '👾', '🚀']
};

export const useMemoryGame = (initialDifficulty: DifficultyLevel = 'easy', initialTheme: GameTheme = 'emojis') => {
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(initialDifficulty);
  const [theme, setTheme] = useState<GameTheme>(initialTheme);
  const [cards, setCards] = useState<CardType[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [lockBoard, setLockBoard] = useState<boolean>(false);
  const [moves, setMoves] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [isGameStarted, setIsGameStarted] = useState<boolean>(false);
  const [isWon, setIsWon] = useState<boolean>(false);

  // Timer Ref to manage cleanup easily
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Get total card count
  const getCardCount = useCallback((diff: DifficultyLevel) => {
    return diff === 'easy' ? 16 : 36;
  }, []);

  // Shuffle logic
  const initializeGame = useCallback((diff: DifficultyLevel = difficulty, th: GameTheme = theme) => {
    const cardCount = getCardCount(diff);
    const pairsCount = cardCount / 2;
    const baseItems = THEME_DATA[th].slice(0, pairsCount);
    
    // Duplicate for pairs
    const gameItems = [...baseItems, ...baseItems];
    
    // Durstenfeld Shuffle
    for (let i = gameItems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [gameItems[i], gameItems[j]] = [gameItems[j], gameItems[i]];
    }

    const initialCards: CardType[] = gameItems.map((content, idx) => ({
      id: `${th}-${idx}-${Math.random().toString(36).substr(2, 9)}`,
      content,
      isFlipped: false,
      isMatched: false
    }));

    // Reset game state variables
    setCards(initialCards);
    setSelectedIndices([]);
    setLockBoard(false);
    setMoves(0);
    setElapsedTime(0);
    setIsGameStarted(false);
    setIsWon(false);

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [difficulty, theme, getCardCount]);

  // Run on mount
  useEffect(() => {
    initializeGame();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [initializeGame]);

  // Running Timer Effect
  useEffect(() => {
    if (isGameStarted && !isWon) {
      timerRef.current = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isGameStarted, isWon]);

  // Check if won
  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.isMatched)) {
      setIsWon(true);
      setIsGameStarted(false);
    }
  }, [cards]);

  // Flip action
  const handleCardClick = useCallback((index: number) => {
    // 1. Board locked check
    if (lockBoard) return;

    // 2. Out of bounds check
    if (index < 0 || index >= cards.length) return;

    const clickedCard = cards[index];

    // 3. Card already flipped/matched check
    if (clickedCard.isFlipped || clickedCard.isMatched) return;

    // Start timer on first move
    if (!isGameStarted) {
      setIsGameStarted(true);
    }

    // Flip the clicked card
    const updatedCards = [...cards];
    updatedCards[index].isFlipped = true;
    setCards(updatedCards);

    const nextSelected = [...selectedIndices, index];
    setSelectedIndices(nextSelected);

    // If we have 2 cards selected, analyze match
    if (nextSelected.length === 2) {
      setMoves((prev) => prev + 1);
      setLockBoard(true);

      const [firstIdx, secondIdx] = nextSelected;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      if (firstCard.content === secondCard.content) {
        // Match! Mark solved
        setTimeout(() => {
          setCards((prevCards) => {
            const copy = [...prevCards];
            copy[firstIdx].isMatched = true;
            copy[secondIdx].isMatched = true;
            return copy;
          });
          setSelectedIndices([]);
          setLockBoard(false);
        }, 300);
      } else {
        // Mismatch! Flip back after delay
        setTimeout(() => {
          setCards((prevCards) => {
            const copy = [...prevCards];
            copy[firstIdx].isFlipped = false;
            copy[secondIdx].isFlipped = false;
            return copy;
          });
          setSelectedIndices([]);
          setLockBoard(false);
        }, 1000);
      }
    }
  }, [cards, selectedIndices, lockBoard, isGameStarted]);

  // Configuration changes trigger automatic restarts
  const changeDifficulty = (newDiff: DifficultyLevel) => {
    setDifficulty(newDiff);
    initializeGame(newDiff, theme);
  };

  const changeTheme = (newTheme: GameTheme) => {
    setTheme(newTheme);
    initializeGame(difficulty, newTheme);
  };

  const restartGame = () => {
    initializeGame(difficulty, theme);
  };

  return {
    cards,
    moves,
    elapsedTime,
    isWon,
    difficulty,
    theme,
    isGameStarted,
    handleCardClick,
    changeDifficulty,
    changeTheme,
    restartGame
  };
};
