import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-add-habit',
  templateUrl: './add-habit.page.html',
  styleUrls: ['./add-habit.page.scss'],
})
export class AddHabitPage {
  title: string = '';
  description: string = '';

  constructor(
    private habitService: HabitService,
    private router: Router,
    private toastController: ToastController
  ) {}

  async addHabit() {
    if (!this.title.trim()) {
      const toast = await this.toastController.create({
        message: 'Please enter a habit title',
        duration: 2000,
        color: 'warning'
      });
      toast.present();
      return;
    }

    await this.habitService.addHabit(this.title, this.description);
    
    const toast = await this.toastController.create({
      message: 'Habit added successfully!',
      duration: 2000,
      color: 'success'
    });
    toast.present();

    this.title = '';
    this.description = '';
    this.router.navigate(['/tabs/home']);
  }
}