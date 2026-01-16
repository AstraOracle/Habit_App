import { Component, OnInit } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
})
export class SettingsPage implements OnInit {
  darkMode: boolean = false;

  constructor(
    private habitService: HabitService,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    this.darkMode = document.body.classList.contains('dark');
  }

  toggleDarkMode(event: any) {
    this.darkMode = event.detail.checked;
    document.body.classList.toggle('dark', this.darkMode);
    
    if (this.darkMode) {
      localStorage.setItem('darkMode', 'true');
    } else {
      localStorage.removeItem('darkMode');
    }
  }

  async clearAllData() {
    const alert = await this.alertController.create({
      header: 'Clear All Data',
      message: 'Are you sure you want to delete all habits and achievements? This action cannot be undone.',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Clear All',
          role: 'destructive',
          handler: async () => {
            await this.habitService.clearAllData();
            
            const toast = await this.toastController.create({
              message: 'All data cleared successfully',
              duration: 2000,
              color: 'success'
            });
            toast.present();
          }
        }
      ]
    });

    await alert.present();
  }

  async showAbout() {
    const alert = await this.alertController.create({
      header: 'About Habit Tracker',
      message: 'Version 1.0.0<br><br>A simple and effective habit tracking app to help you build better habits and achieve your goals.<br><br>Built with Ionic & Angular',
      buttons: ['OK']
    });

    await alert.present();
  }
}