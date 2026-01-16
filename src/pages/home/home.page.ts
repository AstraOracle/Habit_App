import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { HabitService } from '../../services/habit.service';
import { Habit } from '../../models/habit.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  habits: Habit[] = [];
  quote: string = '';

  constructor(
    private habitService: HabitService,
    private router: Router,
    private alertController: AlertController
  ) {}

  async ngOnInit() {
    await this.loadHabits();
    this.quote = this.habitService.getQuote();
  }

  async ionViewWillEnter() {
    await this.loadHabits();
  }

  async loadHabits() {
    this.habits = await this.habitService.getHabits();
  }

  async completeHabit(habit: Habit) {
    await this.habitService.completeHabit(habit.id);
    await this.loadHabits();
  }

  goToDetail(habitId: string) {
    this.router.navigate(['/habit-detail', habitId]);
  }

  async deleteHabit(habit: Habit, event: Event) {
    event.stopPropagation();
    
    const alert = await this.alertController.create({
      header: 'Delete Habit',
      message: `Are you sure you want to delete "${habit.title}"?`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Delete',
          role: 'destructive',
          handler: async () => {
            await this.habitService.deleteHabit(habit.id);
            await this.loadHabits();
          }
        }
      ]
    });

    await alert.present();
  }

  canCompleteToday(habit: Habit): boolean {
    const today = new Date().toDateString();
    const lastCompleted = habit.lastCompleted ? new Date(habit.lastCompleted).toDateString() : null;
    return today !== lastCompleted;
  }
}