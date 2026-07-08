/**
 * Page de base dont héritent tous les Page Objects.
 * Centralise les helpers communs (projet Android uniquement).
 */
export default class Page {
  /** Attend qu'un élément soit affiché puis le retourne. */
  protected async waitForDisplayed(
    selector: string,
    timeout = 20000,
  ): Promise<ChainablePromiseElement> {
    const el = $(selector);
    await el.waitForDisplayed({ timeout });
    return el;
  }
}
