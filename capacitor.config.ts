import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.yourname.lumen',
  appName: 'Lumen',
  webDir: 'www',
  android: {
    allowMixedContent: false,
    backgroundColor: '#0B0B0D'
  }
};

export default config;
