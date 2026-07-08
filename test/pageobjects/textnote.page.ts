import Page from './page.js';

/**
 * Page Object de l'écran d'édition d'une note texte — app Omni Notes.
 */
class TextNotePage extends Page {
  /** Champ titre de la note. */
  private get titleInput() {
    return $('android=new UiSelector().resourceId("it.feio.android.omninotes:id/detail_title")');
  }

  /** Champ contenu de la note. */
  private get contentInput() {
    return $('android=new UiSelector().resourceId("it.feio.android.omninotes:id/detail_content")');
  }

  /** Renseigne le titre de la note. */
  async setTitle(title: string): Promise<void> {
    const input = this.titleInput;
    await input.waitForDisplayed({ timeout: 10000 });
    await input.setValue(title);
  }

  /** Renseigne le contenu de la note. */
  async setContent(content: string): Promise<void> {
    const input = this.contentInput;
    await input.waitForDisplayed({ timeout: 10000 });
    await input.setValue(content);
  }

  /**
   * Flux complet : renseigne titre et contenu d'une note texte (sans pièce
   * jointe).
   *
   * Pré-requis : être déjà sur l'écran d'édition d'une note texte
   * (via `DashboardPage.createTextNote()`).
   */
  async createNote(title: string, content: string): Promise<void> {
    await this.setTitle(title);
    await this.setContent(content);
  }
}

export default new TextNotePage();
