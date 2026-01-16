export interface Habit {
  id: string;
  title: string;
  description: string;
  streak: number;
  bestStreak: number;
  totalCompletions: number;
  createdAt: string;
  lastCompleted: string | null;
  completedDates: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  requiredStreak: number;
  unlocked: boolean;
}
