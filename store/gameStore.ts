import { create } from 'zustand';

interface GameState {
    unlockedLevels: number; // Max level unlocked (default 1)
    starsEarned: Record<number, number>; // levelId -> stars
    completeLevel: (level: number, stars: number) => void;
}

export const useGameStore = create<GameState>((set) => ({
    unlockedLevels: 1, // Start at level 1
    starsEarned: {},
    completeLevel: (level, stars) =>
        set((state) => {
            const currentStars = state.starsEarned[level] || 0;
            const newStars = Math.max(currentStars, stars);
            return {
                starsEarned: { ...state.starsEarned, [level]: newStars },
                unlockedLevels: Math.max(state.unlockedLevels, level + 1), // Unlock next level
            };
        }),
}));
