import * as dotenv from 'dotenv';
import IntroPage from '../test/pageobjects/intro.page.js';

dotenv.config();

/**
 * Configuration commune aux deux modes d'exécution Android.
 * Les configs spécifiques (local Appium / BrowserStack) l'étendent et
 * ne surchargent que ce qui leur est propre (capabilities, services...).
 */
// Les `capabilities` sont fournies par les configs qui étendent cette base
// (local / browserstack), d'où le Omit.
export const config: Omit<WebdriverIO.Config, 'capabilities'> = {
  runner: 'local',

  // WebdriverIO v9 détecte et compile automatiquement le TypeScript
  // (via tsx) tant qu'un tsconfig.json est présent à la racine.

  specs: ['../test/specs/**/*.spec.ts'],
  exclude: [],

  // Nombre d'instances parallèles. Sur BrowserStack, dépend de votre plan.
  maxInstances: 1,

  logLevel: 'info',
  bail: 0,
  waitforTimeout: 20000,
  // Laisse le temps à BrowserStack d'allouer un real device (mise en file possible)
  connectionRetryTimeout: 300000,
  connectionRetryCount: 3,

  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 120000,
  },

  reporters: ['spec'],

  /**
   * Hook exécuté avant CHAQUE test (fixture globale — équivalent WDIO du
   * `beforeEach` Mocha). Parcourt l'intro (5× Skip puis Done) pour amener
   * l'app sur le Dashboard, garantissant un état de départ connu.
   * No-op si l'intro n'est pas affichée (déjà passée dans la session).
   */
  beforeTest: async function () {
    await IntroPage.complete();
  },
};
