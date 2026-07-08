# Mobile Automation Assessment — OmniNotes

Tests end-to-end mobiles **Android** de l'application **OmniNotes**, écrits en
**TypeScript** avec **WebdriverIO + Appium**, exécutables sur les **real devices
BrowserStack** ou en local (émulateur / device).

## Stack

- [WebdriverIO](https://webdriver.io/) v9 (runner + framework Mocha)
- [Appium](https://appium.io/) (driver UiAutomator2 pour Android)
- [BrowserStack App Automate](https://www.browserstack.com/app-automate) (real devices)
- Pattern **Page Object**

## Structure

```
config/
  wdio.shared.conf.ts        # config commune (specs, mocha, timeouts, hook beforeTest…)
  wdio.bs.shared.conf.ts     # base BrowserStack (auth, service, bstack:options)
  wdio.bs.android.conf.ts    # ▶ real device Android (BrowserStack)
  wdio.local.android.conf.ts # ▶ émulateur/device Android local
test/
  specs/                     # les tests (*.spec.ts)
  pageobjects/               # Page Objects (page.ts = classe de base)
  data/                      # jeux de données de test
scripts/
  upload-app.sh              # upload .apk vers BrowserStack → bs://
  upload-media.sh            # upload fichier (pièce jointe) → media://
apps/                        # binaires locaux (.apk, non versionnés)
fixtures/                    # médias utilisés par les tests
```

## Prérequis

- **Node.js 22** (voir `.nvmrc`). ⚠️ **Node ≥ 24 casse les sessions BrowserStack**
  (erreur `UND_ERR_INVALID_ARG` à la création de session). Utilisez impérativement Node 22.
  ```bash
  nvm use            # si nvm est installé (lit .nvmrc)
  node --version     # doit afficher v22.x
  ```
- Un compte **BrowserStack App Automate** (username + access key).

## Installation

```bash
npm install
```

---

## Exécuter les tests sur BrowserStack

### 1. Récupérer ses identifiants BrowserStack

Sur <https://app-automate.browserstack.com/dashboard>, en haut à droite (menu
**Access Key** / **Account**), notez :

- **Username** → `BROWSERSTACK_USERNAME`
- **Access Key** → `BROWSERSTACK_ACCESS_KEY`

### 2. Téléverser l'APK sur BrowserStack

BrowserStack ne prend pas un chemin local : l'app doit d'abord être téléversée,
ce qui renvoie une référence `bs://<hash>`. Deux options :

**a) Via le script fourni** (recommandé) :

```bash
# nécessite BROWSERSTACK_USERNAME / ACCESS_KEY dans .env (voir étape 3)
./scripts/upload-app.sh ./apps/omninotes.apk
```

La réponse JSON contient `"app_url": "bs://xxxxxxxx..."` — c'est la valeur à
mettre dans `BROWSERSTACK_APP_ANDROID`.

**b) Via curl directement :**

```bash
curl -u "USERNAME:ACCESS_KEY" \
  -X POST "https://api-cloud.browserstack.com/app-automate/upload" \
  -F "file=@./apps/omninotes.apk"
```

> L'`app_url` reste valable tant que l'app n'est pas re-téléversée : pas besoin
> de recommencer à chaque run.

### 3. Créer le fichier `.env`

Copiez le modèle puis renseignez vos valeurs :

```bash
cp .env.example .env
```

Contenu minimal pour un run BrowserStack :

```dotenv
# === BrowserStack ===
BROWSERSTACK_USERNAME=votre_username
BROWSERSTACK_ACCESS_KEY=votre_access_key

# Référence de l'app téléversée (étape 2)
BROWSERSTACK_APP_ANDROID=bs://xxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Nom du build affiché dans le dashboard BrowserStack
BROWSERSTACK_BUILD_NAME=Mobile-Automation-Assessment
```

Variables **optionnelles** :

| Variable | Rôle | Défaut |
|---|---|---|
| `BROWSERSTACK_MEDIA` | `media://…` d'un fichier injecté sur le device (tests de pièce jointe, voir `scripts/upload-media.sh`). Plusieurs valeurs séparées par une virgule (max 5). | — |
| `LOCAL_APP_ANDROID` | Chemin de l'`.apk` pour l'exécution **locale** | `./apps/omninotes.apk` |
| `LOCAL_ANDROID_DEVICE` | Nom du device/émulateur local | `Android Emulator` |

> 🔒 `.env` est **gitignoré** : ne jamais committer d'identifiants.

### 4. Choisir le device (optionnel)

Le device et la version d'OS sont fixés dans
[`config/wdio.bs.android.conf.ts`](config/wdio.bs.android.conf.ts) (clés
`deviceName` / `osVersion`, ex. `Samsung Galaxy S23` / `13.0`). Liste des
combinaisons disponibles :
<https://www.browserstack.com/list-of-browsers-and-platforms/app_automate>.

### 5. Lancer

```bash
# tous les specs
npm run test:bs:android

# un seul spec
npx wdio run ./config/wdio.bs.android.conf.ts --spec ./test/specs/dashboard.spec.ts
```

Le lien du rapport (`https://automation.browserstack.com/builds/…`) s'affiche en
fin de run : vidéo, logs device, network logs et étapes y sont consultables.

---

## Exécuter les tests en local

Prérequis : Android SDK, un émulateur lancé **ou** un device en mode debug USB
(`adb devices` doit le lister). Le service Appium démarre automatiquement.

```bash
# placez l'apk dans ./apps/omninotes.apk (ou réglez LOCAL_APP_ANDROID dans .env)
npm run test:local:android
```

---

## Écrire un test

- Les Page Objects étendent [`test/pageobjects/page.ts`](test/pageobjects/page.ts)
  et localisent les vues par **resource-id** Android via `UiSelector`.
- Un hook `beforeTest` (dans [`config/wdio.shared.conf.ts`](config/wdio.shared.conf.ts))
  parcourt l'intro (5× **Next** puis **Done**) avant chaque test, pour démarrer
  systématiquement sur le Dashboard.
- Modèles à suivre : [`test/pageobjects/dashboard.page.ts`](test/pageobjects/dashboard.page.ts)
  et [`test/specs/dashboard.spec.ts`](test/specs/dashboard.spec.ts).

## Qualité de code

```bash
npm run lint        # ESLint
npm run lint:fix    # ESLint + corrections auto
npm run format      # Prettier
```
