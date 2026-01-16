import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Habit, Achievement } from '../models/habit.model';

@Injectable({
  providedIn: 'root'
})
export class HabitService {
  private readonly HABITS_KEY = 'habits';
  private readonly ACHIEVEMENTS_KEY = 'achievements';

  private quotes = [
    "The secret of getting ahead is getting started.",
    "Success is the sum of small efforts repeated day in and day out.",
    "Don't watch the clock; do what it does. Keep going.",
    "The only way to do great work is to love what you do.",
    "Believe you can and you're halfway there.",
    "Start where you are. Use what you have. Do what you can.",
    "It always seems impossible until it's done.",
    "The future depends on what you do today.",
    "You don't have to be great to start, but you have to start to be great.",
    "Small daily improvements over time lead to stunning results."
  ];

  private achievementTemplates: Achievement[] = [
    {
      id: 'streak_3',
      title: 'Getting Started',
      description: 'Complete a 3-day streak',
      icon: 'flame',
      requiredStreak: 3,
      unlocked: false
    },
    {
      id: 'streak_7',
      title: 'One Week Warrior',
      description: 'Complete a 7-day streak',
      icon: 'ribbon',
      requiredStreak: 7,
      unlocked: false
    },
    {
      id: 'streak_14',
      title: 'Two Week Champion',
      description: 'Complete a 14-day streak',
      icon: 'star',
      requiredStreak: 14,
      unlocked: false
    },
    {
      id: 'streak_30',
      title: 'Monthly Master',
      description: 'Complete a 30-day streak',
      icon: 'medal',
      requiredStreak: 30,
      unlocked: false
    },
    {
      id: 'streak_60',
      title: 'Two Month Legend',
      description: 'Complete a 60-day streak',
      icon: 'trophy',
      requiredStreak: 60,
      unlocked: false
    },
    {
      id: 'streak_100',
      title: 'Century Club',
      description: 'Complete a 100-day streak',
      icon: 'diamond',
      requiredStreak: 100,
      unlocked: false
    }
  ];

  constructor(private storage: Storage) {
    this.initializeAchievements();
  }

  private async initializeAchievements() {
    const existing = await this.storage.get(this.ACHIEVEMENTS_KEY);
    if (!existing) {
      await this.storage.set(this.ACHIEVEMENTS_KEY, this.achievementTemplates);
    }
  }

  async addHabit(title: string, description: string): Promise<Habit> {
    const habit: Habit = {
      id: this.generateId(),
      title,
      description,
      streak: 0,
      bestStreak: 0,
      totalCompletions: 0,
      createdAt: new Date().toISOString(),
      lastCompleted: null,
      completedDates: []
    };

    const habits = await this.getHabits();
    habits.push(habit);
    await this.storage.set(this.HABITS_KEY, habits);
    return habit;
  }

  async getHabits(): Promise<Habit[]> {
    const habits = await this.storage.get(this.HABITS_KEY);
    return habits || [];
  }

  async getHabitById(id: string): Promise<Habit | null> {
    const habits = await this.getHabits();
    return habits.find(h => h.id === id) || null;
  }

  async completeHabit(habitId: string): Promise<void> {
    const habits = await this.getHabits();
    const habitIndex = habits.findIndex(h => h.id === habitId);
    
    if (habitIndex === -1) return;

    const habit = habits[habitIndex];
    const today = new Date().toISOString();
    
    if (!habit.completedDates) {
      habit.completedDates = [];
    }
    
    habit.completedDates.push(today);
    habit.lastCompleted = today;
    habit.totalCompletions = (habit.totalCompletions || 0) + 1;
    
    habit.streak = this.calculateStreak(habit);
    habit.bestStreak = Math.max(habit.bestStreak || 0, habit.streak);

    habits[habitIndex] = habit;
    await this.storage.set(this.HABITS_KEY, habits);
    await this.updateAchievements(habit.streak);
  }

  calculateStreak(habit: Habit): number {
    if (!habit.completedDates || habit.completedDates.length === 0) {
      return 0;
    }

    const sortedDates = habit.completedDates
      .map((d: any) => new Date(d))
      .sort((a: any, b: any) => b.getTime() - a.getTime());

    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    for (let i = 0; i < sortedDates.length; i++) {
      const completedDate = new Date(sortedDates[i]);
      completedDate.setHours(0, 0, 0, 0);

      const daysDiff = Math.floor(
        (currentDate.getTime() - completedDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (daysDiff === streak) {
        streak++;
      } else if (daysDiff > streak) {
        break;
      }
    }

    return streak;
  }

  async deleteHabit(habitId: string): Promise<void> {
    let habits = await this.getHabits();
    habits = habits.filter(h => h.id !== habitId);
    await this.storage.set(this.HABITS_KEY, habits);
  }

  async getAchievements(): Promise<Achievement[]> {
    const achievements = await this.storage.get(this.ACHIEVEMENTS_KEY);
    return achievements || this.achievementTemplates;
  }

  private async updateAchievements(currentStreak: number): Promise<void> {
    const achievements = await this.getAchievements();
    let updated = false;

    for (const achievement of achievements) {
      if (!achievement.unlocked && currentStreak >= achievement.requiredStreak) {
        achievement.unlocked = true;
        updated = true;
      }
    }

    if (updated) {
      await this.storage.set(this.ACHIEVEMENTS_KEY, achievements);
    }
  }

  getQuote(): string {
    const randomIndex = Math.floor(Math.random() * this.quotes.length);
    return this.quotes[randomIndex];
  }

  async clearAllData(): Promise<void> {
    await this.storage.set(this.HABITS_KEY, []);
    await this.storage.set(this.ACHIEVEMENTS_KEY, this.achievementTemplates);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
