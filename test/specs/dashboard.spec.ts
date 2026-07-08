import { expect } from '@wdio/globals';
import DashboardPage from '../pageobjects/dashboard.page.js';

/**
 * Le hook `beforeTest` (config/wdio.shared.conf.ts) parcourt l'intro (5× Skip
 * puis Done) avant le test, donc on démarre sur le Dashboard.
 */
describe('Dashboard Omni Notes', () => {
  it('affiche le Dashboard et ses 3 boutons de création après l\'intro', async () => {
    // Déploie le menu du FAB et vérifie les 3 actions de création
    await DashboardPage.openCreateMenu();
    await expect(DashboardPage.textNoteButton).toBeDisplayed();
    await expect(DashboardPage.checklistButton).toBeDisplayed();
    await expect(DashboardPage.photoButton).toBeDisplayed();
  });
});
