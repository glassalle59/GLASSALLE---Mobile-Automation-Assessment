import type { Options } from '@wdio/types';
import { config as sharedConfig } from './wdio.shared.conf.js';

/**
 * Base commune aux exécutions BrowserStack (real devices).
 * La config Android BrowserStack importe `bsBaseConfig` et y ajoute
 * ses `capabilities` (device, OS, app...).
 *
 * Variables d'environnement requises (voir .env.example) :
 *   - BROWSERSTACK_USERNAME
 *   - BROWSERSTACK_ACCESS_KEY
 *   - BROWSERSTACK_APP_ANDROID (bs://<id> renvoyé à l'upload)
 */
export const bsBaseConfig: Partial<Options.Testrunner> = {
  ...sharedConfig,

  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,

  hostname: 'hub.browserstack.com',

  services: [['browserstack', {}]],
};

/**
 * Options BrowserStack communes à fusionner dans chaque capability
 * via `'bstack:options'`.
 */
export const bsCommonOptions = {
  projectName: 'Mobile-Automation-Assessment',
  buildName: process.env.BROWSERSTACK_BUILD_NAME || 'Mobile-Automation-Assessment',
  debug: true,
  networkLogs: true,
  interactiveDebugging: true,
};
