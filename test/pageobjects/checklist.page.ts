import Page from './page.js';
import ToolbarPage from './toolbar.page.js';

/**
 * Page Object de l'écran d'édition d'une checklist — app Omni Notes.
 *
 * L'ajout de pièce jointe passe par la toolbar partagée ({@link ToolbarPage}),
 * commune aux écrans checklist et note texte.
 */
class ChecklistPage extends Page {
  /** Champ titre de la note. */
  private get titleInput() {
    return $('android=new UiSelector().resourceId("it.feio.android.omninotes:id/detail_title")');
  }

  /** Champ de saisie d'un nouvel item de la checklist. */
  private get itemInput() {
    return $('android=new UiSelector().text("New item")');
  }

  /** Renseigne le titre de la checklist. */
  async setTitle(title: string): Promise<void> {
    const input = this.titleInput;
    await input.waitForDisplayed({ timeout: 10000 });
    await input.setValue(title);
  }

  /** Renseigne un item dans la checklist. */
  async addItem(item: string): Promise<void> {
    const input = this.itemInput;
    await input.waitForExist({ timeout: 15000 });
    await input.click();
    await browser.keys(item);
  }

  /**
   * Flux complet : crée une checklist avec un titre, un item et une pièce
   * jointe fichier (via la toolbar partagée).
   *
   * Pré-requis : être déjà sur l'écran d'édition d'une checklist
   * (via `DashboardPage.createChecklist()`).
   */
  async createWithFileAttachment(
    title: string,
    item: string,
    fileName: string,
  ): Promise<void> {
    await this.setTitle(title);
    await this.addItem(item);
    await ToolbarPage.attachFile(fileName);
  }
}

export default new ChecklistPage();
