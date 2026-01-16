import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { HabitService } from '../../services/habit.service';
import { Habit } from '../../models/habit.model';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-habit-detail',
  templateUrl: './habit-detail.page.html',
  styleUrls: ['./habit-detail.page.scss'],
})
export class HabitDetailPage implements OnInit {
  habit: Habit | null = null;
  habitId: string = '';
  
  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Streak Progress',
        fill: true,
        tension: 0.4,
        borderColor: '#5260ff',
        backgroundColor: 'rgba(82, 96, 255, 0.1)'
      }
    ]
  };

  public lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private habitService: HabitService,
    private alertController: AlertController
  ) {}

  async ngOnInit() {
    this.habitId = this.route.snapshot.paramMap.get('id') || '';
    await this.loadHabit();
  }

  async loadHabit() {
    this.habit = await this.habitService.getHabitById(this.habitId);
    if (this.habit) {
      this.generateChartData();
    }
  }

  generateChartData() {
    if (!this.habit || !this.habit.completedDates || this.habit.completedDates.length === 0) {
      return;
    }

    const dates = this.habit.completedDates
      .map(d => new Date(d))
      .sort((a, b) => a.getTime() - b.getTime());

    const labels: string[] = [];
    const data: number[] = [];
    let currentStreak = 0;

    dates.forEach((date, index) => {
      if (index === 0 || this.isConsecutiveDay(dates[index - 1], date)) {
        currentStreak++;
      } else {
        currentStreak = 1;
      }
      
      labels.push(this.formatDate(date));
      data.push(currentStreak);
    });

    this.lineChartData = {
      labels: labels.slice(-14),
      datasets: [
        {
          data: data.slice(-14),
          label: 'Streak Progress',
          fill: true,
          tension: 0.4,
          borderColor: '#5260ff',
          backgroundColor: 'rgba(82, 96, 255, 0.1)'
        }
      ]
    };
  }

  isConsecutiveDay(date1: Date, date2: Date): boolean {
    const diff = Math.abs(date2.getTime() - date1.getTime());
    return diff === 86400000;
  }

  formatDate(date: Date): string {
    return `${date.getMonth() + 1}/${date.getDate()}`;
  }

  async deleteHabit() {
    const alert = await this.alertController.create({
      header: 'Delete Habit',
      message: `Are you sure you want to delete "${this.habit?.title}"?`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Delete',
          role: 'destructive',
          handler: async () => {
            await this.habitService.deleteHabit(this.habitId);
            this.router.navigate(['/tabs/home']);
          }
        }
      ]
    });

    await alert.present();
  }

  goBack() {
    this.router.navigate(['/tabs/home']);
  }
}