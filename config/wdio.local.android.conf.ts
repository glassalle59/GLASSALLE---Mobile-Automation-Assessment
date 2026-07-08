import type { Options } from '@wdio/types';
import { config as sharedConfig } from './wdio.shared.conf.js';

/**
 * Exécution locale Android (émulateur ou device branché en USB).
 * Prérequis : Android SDK + un émulateur lancé OU un device en mode debug,
 * vérifiable avec `adb devices`. Le service appium démarre le serveur Appium.
 *   npm run test:local:android
 */
export const config: Options.Testrunner = {
  ...sharedConfig,

  port: 4723,
  services: ['appium'],

  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': process.env.LOCAL_ANDROID_DEVICE || 'Android Emulator',
      'appium:app': process.env.LOCAL_APP_ANDROID || './apps/omninotes.apk',
      'appium:autoGrantPermissions': true,
      'appium:newCommandTimeout': 240,
    },
  ],
} as Options.Testrunner;
