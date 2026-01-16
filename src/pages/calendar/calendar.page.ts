import { Component, OnInit } from '@angular/core';
import { HabitService } from '../../services/habit.service';
import { Habit } from '../../models/habit.model';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.page.html',
  styleUrls: ['./calendar.page.scss'],
})
export class CalendarPage implements OnInit {
  habits: Habit[] = [];
  weekDays: { day: string; date: Date }[] = [];

  constructor(private habitService: HabitService) {}

  async ngOnInit() {
    this.generateWeekDays();
    await this.loadHabits();
  }

  async ionViewWillEnter() {
    await this.loadHabits();
  }

  generateWeekDays() {
    const today = new Date();
    const currentDay = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - (currentDay === 0 ? 6 : currentDay - 1));

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    this.weekDays = days.map((day, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return { day, date };
    });
  }

  async loadHabits() {
    this.habits = await this.habitService.getHabits();
  }

  isCompletedOnDate(habit: Habit, date: Date): boolean {
    const dateString = date.toDateString();
    return habit.completedDates?.some(d => new Date(d).toDateString() === dateString) || false;
  }

  isToday(date: Date): boolean {
    return date.toDateString() === new Date().toDateString();
  }
}