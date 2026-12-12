import { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'org.gttmedical.abicalculator',
  appName: 'GTT ABI Calculator',
  webDir: 'www',
  bundledWebRuntime: false,
  android: { allowMixedContent: false }
};
export default config;
