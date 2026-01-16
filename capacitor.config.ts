import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.habittracker',
  appName: 'habit-tracker-app',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;