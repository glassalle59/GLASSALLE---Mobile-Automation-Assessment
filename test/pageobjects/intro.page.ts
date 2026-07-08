import Page from './page.js';

/**
 * Page Object de l'intro / onboarding affiché au premier lancement (Omni Notes).
 *
 * L'écran d'intro n'expose pas de bouton « Skip » : la navigation se fait via
 * le bouton `next` (ImageButton), slide après slide. Sur la dernière slide,
 * `next` est remplacé par `done`.
 *
 * Flux pour atteindre le Dashboard : cliquer 5 fois sur « Next » puis une fois
 * sur « Done ».
 */
class IntroPage extends Page {
  private get nextButton() {
    return $('android=new UiSelector().resourceId("it.feio.android.omninotes:id/next")');
  }

  private get doneButton() {
    return $('android=new UiSelector().resourceId("it.feio.android.omninotes:id/done")');
  }

  /**
   * True si l'intro est affichée. Attend l'apparition du bouton `next`
   * jusqu'à `timeout`.
   */
  async isDisplayed(timeout = 20000): Promise<boolean> {
    try {
      await this.nextButton.waitForExist({ timeout });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Parcourt l'intro pour arriver sur le Dashboard : 5 clics sur « Next »
   * puis un clic sur « Done ». No-op si l'intro n'est pas affichée
   * (ex: déjà passée lors d'un test précédent de la même session).
   */
  async complete(): Promise<void> {
    if (!(await this.isDisplayed())) {
      return;
    }

    for (let i = 0; i < 5; i++) {
      const next = await this.nextButton;
      await next.waitForDisplayed({ timeout: 10000 });
      await next.click();
    }

    const done = await this.doneButton;
    await done.waitForDisplayed({ timeout: 10000 });
    await done.click();
  }
}

export default new IntroPage();
