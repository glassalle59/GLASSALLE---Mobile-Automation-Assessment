import { expect } from '@wdio/globals';
import DashboardPage from '../pageobjects/dashboard.page.js';
import ChecklistPage from '../pageobjects/checklist.page.js';
import ToolbarPage from '../pageobjects/toolbar.page.js';
import { checklistData } from '../data/checklist.data.js';

/**
 * Le hook `beforeTest` (config/wdio.shared.conf.ts) parcourt l'intro avant
 * chaque test, donc on démarre sur le Dashboard.
 */
describe('Création de checklist avec pièce jointe', () => {
  it('crée une checklist avec pièce jointe et l\'affiche sur le Dashboard', async () => {
    // GIVEN l'application est sur le Dashboard (intro franchie par le hook beforeTest)

    // WHEN je crée une checklist avec un titre, un item et un fichier joint,
    //      puis je reviens au Dashboard
    await DashboardPage.createChecklist();
    await ChecklistPage.createWithFileAttachment(
      checklistData.title,
      checklistData.item,
      checklistData.attachmentFileName,
    );
    await ToolbarPage.goBackToDashboard();

    // THEN la checklist apparaît dans la liste avec son titre, son item,
    //      et la miniature de pièce jointe est affichée
    await expect(DashboardPage.noteTitle).toHaveText(checklistData.title);
    await expect(DashboardPage.noteContent).toHaveText(checklistData.item, {
      containing: true,
    });
    await expect(DashboardPage.noteAttachment).toBeDisplayed();
  });

  // TODO: réactiver — le bandeau « CAN'T SAVE AN EMPTY NOTE » est transitoire,
  // sa détection reste à fiabiliser.
  it.skip('n\'enregistre pas une checklist vide et affiche le bandeau d\'erreur', async () => {
    // GIVEN l'application est sur le Dashboard (intro franchie par le hook beforeTest)

    // WHEN j'ouvre l'éditeur de checklist sans rien remplir ni joindre,
    //      puis je tente de revenir au Dashboard
    await DashboardPage.createChecklist();
    await ToolbarPage.goBackToDashboard();

    // THEN le bandeau « CAN'T SAVE AN EMPTY NOTE » s'affiche
    await expect(ToolbarPage.emptyNoteBanner).toBeDisplayed();
  });
});
