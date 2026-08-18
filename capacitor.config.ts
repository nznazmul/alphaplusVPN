import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.alphaplusvpn.app',
  appName: 'Alpha Plus VPN',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  android: {
    backgroundColor: '#080E1E',
    allowMixedContent: true
  }
};

export default config;
