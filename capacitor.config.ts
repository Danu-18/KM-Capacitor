import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.daniyal.dev.karmuqabla',
  appName: 'karmuqbla',
  webDir: 'out',
  server: {
    // Use HTTP scheme for local development
    androidScheme: 'http',
    cleartext: true,
    // Allow navigation to external URLs
    allowNavigation: ['*']
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true
    }
  }
};

export default config;
