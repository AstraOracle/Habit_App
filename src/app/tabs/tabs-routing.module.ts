import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../../pages/home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'add-habit',
        loadChildren: () => import('../../pages/add-habit/add-habit.module').then(m => m.AddHabitPageModule)
      },
      {
        path: 'achievements',
        loadChildren: () => import('../../pages/achievements/achievements.module').then(m => m.AchievementsPageModule)
      },
      {
        path: 'calendar',
        loadChildren: () => import('../../pages/calendar/calendar.module').then(m => m.CalendarPageModule)
      },
      {
        path: 'settings',
        loadChildren: () => import('../../pages/settings/settings.module').then(m => m.SettingsPageModule)
      },
      {
        path: '',
        redirectTo: '/tabs/home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/home',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TabsPageRoutingModule {}
