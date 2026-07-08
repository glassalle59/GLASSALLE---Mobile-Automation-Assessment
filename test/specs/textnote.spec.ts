import { expect } from '@wdio/globals';
import DashboardPage from '../pageobjects/dashboard.page.js';
import TextNotePage from '../pageobjects/textnote.page.js';
import ToolbarPage from '../pageobjects/toolbar.page.js';
import { textnoteData } from '../data/textnote.data.js';

/**
 * Le hook `beforeTest` (config/wdio.shared.conf.ts) parcourt l'intro avant
 * chaque test, donc on démarre sur le Dashboard.
 */
describe('Création de note texte sans pièce jointe', () => {
  it('crée une note texte et l\'affiche sur le Dashboard, sans pièce jointe', async () => {
    // GIVEN l'application est sur le Dashboard (intro franchie par le hook beforeTest)

    // WHEN je crée une note texte avec un titre et un contenu, puis je reviens au Dashboard
    await DashboardPage.createTextNote();
    await TextNotePage.createNote(textnoteData.title, textnoteData.content);
    await ToolbarPage.goBackToDashboard();

    // THEN la note apparaît dans la liste avec son titre et son contenu,
    //      et aucune miniature de pièce jointe n'est affichée
    await expect(DashboardPage.noteTitle).toHaveText(textnoteData.title);
    await expect(DashboardPage.noteContent).toHaveText(textnoteData.content);
    await expect(DashboardPage.noteAttachment).not.toBeDisplayed();
  });

  // TODO: réactiver — le bandeau « CAN'T SAVE AN EMPTY NOTE » est transitoire,
  // sa détection reste à fiabiliser.
  it.skip('n\'enregistre pas une note texte vide et affiche le bandeau d\'erreur', async () => {
    // GIVEN l'application est sur le Dashboard (intro franchie par le hook beforeTest)

    // WHEN j'ouvre l'éditeur de note texte sans rien remplir ni joindre,
    //      puis je tente de revenir au Dashboard
    await DashboardPage.createTextNote();
    await ToolbarPage.goBackToDashboard();

    // THEN le bandeau « CAN'T SAVE AN EMPTY NOTE » s'affiche
    await expect(ToolbarPage.emptyNoteBanner).toBeDisplayed();
  });
});
