import Page from './page.js';

/**
 * Page Object du Dashboard (liste des notes) — app Omni Notes.
 *
 * Le bouton flottant (FAB) `fab_expand_menu_button` déploie un menu avec les
 * actions de création : note texte, checklist, photo. Ce même bouton referme
 * le menu (rôle « cancel » ci-dessous).
 */
class DashboardPage extends Page {
  /** FAB principal : ouvre le menu de création (et le referme = toggle). */
  get openPlusButton() {
    return $(
      'android=new UiSelector().resourceId("it.feio.android.omninotes:id/fab_expand_menu_button")',
    );
  }

  /** Action « Photo ». */
  get photoButton() {
    return $('android=new UiSelector().resourceId("it.feio.android.omninotes:id/fab_camera")');
  }

  /** Action « Checklist ». */
  get checklistButton() {
    return $(
      'android=new UiSelector().resourceId("it.feio.android.omninotes:id/fab_checklist")',
    );
  }

  /** Action « Note texte ». */
  get textNoteButton() {
    return $('android=new UiSelector().resourceId("it.feio.android.omninotes:id/fab_note")');
  }

  /**
   * Bouton d'annulation : identique au FAB principal (le même bouton referme
   * le menu déployé).
   */
  private get cancelButton() {
    return this.openPlusButton;
  }

  /** Ouvre le menu de création flottant. */
  async openCreateMenu(): Promise<void> {
    await (await this.openPlusButton).click();
    await (await this.textNoteButton).waitForDisplayed({ timeout: 10000 });
  }

  /** Referme le menu de création flottant. */
  async closeCreateMenu(): Promise<void> {
    await (await this.cancelButton).click();
  }

  /** Ouvre le menu puis crée une nouvelle note texte. */
  async createTextNote(): Promise<void> {
    await this.openCreateMenu();
    await (await this.textNoteButton).click();
  }

  /** Ouvre le menu puis crée une nouvelle checklist. */
  async createChecklist(): Promise<void> {
    await this.openCreateMenu();
    await (await this.checklistButton).click();
  }

  /** Ouvre le menu puis crée une note photo. */
  async createPhotoNote(): Promise<void> {
    await this.openCreateMenu();
    await (await this.photoButton).click();
  }

  /** Titre d'une note dans la liste. */
  get noteTitle() {
    return $('android=new UiSelector().resourceId("it.feio.android.omninotes:id/note_title")');
  }

  /** Contenu d'une note dans la liste. */
  get noteContent() {
    return $('android=new UiSelector().resourceId("it.feio.android.omninotes:id/note_content")');
  }

  /** Miniature de pièce jointe d'une note dans la liste. */
  get noteAttachment() {
    return $(
      'android=new UiSelector().resourceId("it.feio.android.omninotes:id/attachmentThumbnail")',
    );
  }

  /** True si le Dashboard est affiché (FAB principal visible). */
  async isDisplayed(): Promise<boolean> {
    return (await this.openPlusButton).isDisplayed();
  }
}

export default new DashboardPage();
