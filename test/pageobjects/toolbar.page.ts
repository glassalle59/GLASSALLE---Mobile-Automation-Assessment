import Page from './page.js';

/**
 * Page Object de la barre d'outils (toolbar) de l'écran d'édition — app Omni
 * Notes.
 *
 * Cette toolbar est **partagée** par les écrans d'édition d'une note texte ET
 * d'une checklist : c'est donc ici que vit la logique commune, notamment
 * l'ajout d'une **pièce jointe fichier** (`ChecklistPage` / `TextNotePage`
 * y délèguent).
 */
class ToolbarPage extends Page {
  /** Bouton de retour de la toolbar (content-desc "drawer open"). */
  private get returnButton() {
    return $('android=new UiSelector().description("drawer open")');
  }

  /** Revient au Dashboard depuis un écran d'édition (sauvegarde la note). */
  async goBackToDashboard(): Promise<void> {
    const button = this.returnButton;
    await button.waitForDisplayed({ timeout: 10000 });
    await button.click();
  }

  /**
   * Bandeau (crouton) affiché lorsqu'on tente de sauvegarder une note vide :
   * « CAN'T SAVE AN EMPTY NOTE ». Match insensible à la casse et à
   * l'apostrophe.
   */
  get emptyNoteBanner() {
    return $('android=new UiSelector().textMatches("(?i).*can.t save an empty note.*")');
  }

  /** Bouton d'ouverture du menu de pièces jointes (icône trombone). */
  private get attachmentMenuButton() {
    return $('android=new UiSelector().resourceId("it.feio.android.omninotes:id/menu_attachment")');
  }

  /** Bouton « More options » (menu overflow — content-desc). */
  private get moreOptionsButton() {
    return $('~More options');
  }

  /** Action « Fichiers » dans le menu de pièces jointes. */
  private get attachmentFileButton() {
    return $('android=new UiSelector().resourceId("it.feio.android.omninotes:id/files")');
  }

  /** Ouvre le menu des pièces jointes. */
  async openAttachmentMenu(): Promise<void> {
    const button = this.attachmentMenuButton;
    await button.waitForDisplayed({ timeout: 10000 });
    await button.click();
  }

  /** Choisit l'action « Fichiers » (ouvre le sélecteur système). */
  async chooseFileAttachment(): Promise<void> {
    const button = this.attachmentFileButton;
    await button.waitForDisplayed({ timeout: 10000 });
    await button.click();
  }

  /**
   * Sélectionne un fichier dans le sélecteur système Android
   * (`com.google.android.documentsui`) qui s'ouvre après
   * `chooseFileAttachment()`.
   *
   * Le fichier injecté par BrowserStack (capability `uploadMedia`) apparaît
   * directement dans « Recent files » du sélecteur : on l'attend par son nom
   * (scroll de sécurité s'il est hors écran) puis on le sélectionne.
   *
   * @param fileName Nom (ou fragment) du fichier à sélectionner.
   */
  async selectFileFromDevice(fileName: string): Promise<void> {
    const fileSelector = `android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().textContains("${fileName}"))`;
    const byText = `android=new UiSelector().textContains("${fileName}")`;

    const file = $(byText);
    await file.waitForExist({ timeout: 20000 });

    // Amène le fichier à l'écran s'il est dans une liste scrollable
    const scrollable = $(fileSelector);
    if (await scrollable.isExisting()) {
      await scrollable.click();
      return;
    }

    await file.click();
  }

  /**
   * Flux complet d'ajout d'une pièce jointe fichier depuis un écran d'édition
   * (note texte ou checklist) : ouvre le menu, choisit « Fichiers » puis
   * sélectionne le fichier sur le device.
   *
   * @param fileName Nom (ou fragment) du fichier à joindre.
   */
  async attachFile(fileName: string): Promise<void> {
    await this.openAttachmentMenu();
    await this.chooseFileAttachment();
    await this.selectFileFromDevice(fileName);
  }
}

export default new ToolbarPage();
