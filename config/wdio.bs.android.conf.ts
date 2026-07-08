import type { Options } from '@wdio/types';
import { bsBaseConfig, bsCommonOptions } from './wdio.bs.shared.conf.js';

/**
 * Exécution sur real devices Android via BrowserStack.
 *   npm run test:bs:android
 *
 * Liste des devices/OS disponibles :
 *   https://www.browserstack.com/list-of-browsers-and-platforms/app_automate
 */

// Fichier(s) à injecter sur le device (dossier Downloads sur Android).
// Valeur = un ou plusieurs media://... séparés par une virgule (voir
// scripts/upload-media.sh). Max 5 fichiers / session.
const uploadMedia = process.env.BROWSERSTACK_MEDIA
  ? process.env.BROWSERSTACK_MEDIA.split(',').map((m) => m.trim())
  : undefined;

export const config: Options.Testrunner = {
  ...bsBaseConfig,

  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      // App téléversée sur BrowserStack (bs://...) — voir scripts/upload-app.sh
      'appium:app': process.env.BROWSERSTACK_APP_ANDROID,
      // Démarrage à froid d'OmniNotes lent sur real device : le `am start` par
      // défaut expire à 20s. On rallonge le timeout adb et on attend n'importe
      // quelle activité de l'app plutôt que d'imposer la MainActivity.
      'appium:adbExecTimeout': 120000,
      'appium:appWaitActivity': '*',
      'appium:appWaitDuration': 60000,
      'appium:autoGrantPermissions': true,
      'bstack:options': {
        ...bsCommonOptions,
        deviceName: 'Samsung Galaxy S23',
        osVersion: '13.0',
        sessionName: 'OmniNotes E2E - Android',
        ...(uploadMedia ? { uploadMedia } : {}),
      },
    },
  ],
} as Options.Testrunner;
