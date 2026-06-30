import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.suprafly.agro',
  appName: 'SupraFly Agro',
  webDir: 'www',
  backgroundColor: '#0A1929',
  android: {
    backgroundColor: '#0A1929',
    allowMixedContent: false
  },
  server: {
    androidScheme: 'https'
  }
};

export default config;
