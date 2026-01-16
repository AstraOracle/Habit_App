import { Component, OnInit } from '@angular/core';
import { HabitService } from '../../services/habit.service';
import { Achievement } from '../../models/habit.model';

@Component({
  selector: 'app-achievements',
  templateUrl: './achievements.page.html',
  styleUrls: ['./achievements.page.scss'],
})
export class AchievementsPage implements OnInit {
  achievements: Achievement[] = [];
  totalUnlocked: number = 0;

  constructor(private habitService: HabitService) {}

  async ngOnInit() {
    await this.loadAchievements();
  }

  async ionViewWillEnter() {
    await this.loadAchievements();
  }

  async loadAchievements() {
    this.achievements = await this.habitService.getAchievements();
    this.totalUnlocked = this.achievements.filter(a => a.unlocked).length;
  }
}