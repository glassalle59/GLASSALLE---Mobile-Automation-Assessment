#!/usr/bin/env bash
#
# Téléverse une app (.apk) vers BrowserStack et affiche le `bs://<id>`
# à reporter dans .env (BROWSERSTACK_APP_ANDROID).
#
# Usage:
#   ./scripts/upload-app.sh ./apps/omninotes.apk
#
set -euo pipefail

if [ -z "${1:-}" ]; then
  echo "Usage: $0 <chemin/vers/app.apk|app.ipa>" >&2
  exit 1
fi

APP_PATH="$1"

# Charge .env si présent pour récupérer les identifiants
if [ -f .env ]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

: "${BROWSERSTACK_USERNAME:?BROWSERSTACK_USERNAME manquant (voir .env)}"
: "${BROWSERSTACK_ACCESS_KEY:?BROWSERSTACK_ACCESS_KEY manquant (voir .env)}"

echo "Upload de $APP_PATH vers BrowserStack..."
curl -s -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \
  -X POST "https://api-cloud.browserstack.com/app-automate/upload" \
  -F "file=@$APP_PATH"
echo ""
echo "→ Copiez la valeur \"app_url\" (bs://...) dans votre fichier .env"
