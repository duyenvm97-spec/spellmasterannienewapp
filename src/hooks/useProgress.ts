import { useState, useEffect } from 'react';

export interface Progress {
  learnedWords: string[];
  incorrectWords: Record<string, number>;
  pronunciationScores: Record<string, number>;
  stars: number;
}

const STORAGE_KEY = 'spellmaster_progress';

const initialProgress: Progress = {
  learnedWords: [],
  incorrectWords: {},
  pronunciationScores: {},
  stars: 0,
};

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialProgress;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const addLearnedWord = (word: string) => {
    setProgress(prev => ({
      ...prev,
      learnedWords: Array.from(new Set([...prev.learnedWords, word])),
    }));
  };

  const addIncorrectWord = (word: string) => {
    setProgress(prev => ({
      ...prev,
      incorrectWords: {
        ...prev.incorrectWords,
        [word]: (prev.incorrectWords[word] || 0) + 1,
      },
    }));
  };

  const updatePronunciationScore = (word: string, score: number) => {
    setProgress(prev => ({
      ...prev,
      pronunciationScores: {
        ...prev.pronunciationScores,
        [word]: Math.max(prev.pronunciationScores[word] || 0, score),
      },
    }));
  };

  const addStars = (amount: number) => {
    setProgress(prev => ({
      ...prev,
      stars: prev.stars + amount,
    }));
  };

  return {
    progress,
    addLearnedWord,
    addIncorrectWord,
    updatePronunciationScore,
    addStars,
  };
}
