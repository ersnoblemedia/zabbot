"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

interface GamificationState {
  xp: number;
  streak: number;
  hearts: number;
  dailyXP: number;
}

interface GamificationContextType extends GamificationState {
  addXP: (amount: number) => void;
  incrementStreak: () => void;
  loseHeart: () => void;
  refillHearts: () => void;
}

const defaultState: GamificationState = {
  xp: 0,
  streak: 0,
  hearts: 5,
  dailyXP: 0,
};

const GamificationContext = createContext<GamificationContextType | undefined>(
  undefined
);

export const GamificationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [state, setState] = useState<GamificationState>(defaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("zabbot_gamification");
    if (saved) {
      setState(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("zabbot_gamification", JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const addXP = (amount: number) => {
    setState((prev) => ({
      ...prev,
      xp: prev.xp + amount,
      dailyXP: prev.dailyXP + amount,
    }));
  };

  const incrementStreak = () => {
    setState((prev) => ({
      ...prev,
      streak: prev.streak + 1,
    }));
  };

  const loseHeart = () => {
    setState((prev) => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1),
    }));
  };

  const refillHearts = () => {
    setState((prev) => ({
      ...prev,
      hearts: 5,
    }));
  };

  return (
    <GamificationContext.Provider
      value={{
        ...state,
        addXP,
        incrementStreak,
        loseHeart,
        refillHearts,
      }}
    >
      {children}
    </GamificationContext.Provider>
  );
};

export const useGamification = () => {
  const context = useContext(GamificationContext);
  if (context === undefined) {
    throw new Error(
      "useGamification must be used within a GamificationProvider"
    );
  }
  return context;
};
