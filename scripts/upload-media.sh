#!/usr/bin/env bash
#
# Téléverse un fichier (PDF, DOC(X), XLS(X), CSV, TXT, image, vidéo) vers
# BrowserStack et affiche le `media://<id>` à reporter dans .env
# (BROWSERSTACK_MEDIA). Ce média est ensuite injecté sur le device via la
# capability `uploadMedia` et disponible dans le dossier Downloads (Android).
#
# Endpoint distinct de celui des apps (upload-media, pas upload).
#
# Contraintes BrowserStack : fichiers non-média max 15 MB, 5 fichiers / session,
# rétention 30 jours. Les fichiers non-média requièrent un plan Device Cloud Pro.
#
# Usage:
#   ./scripts/upload-media.sh ./fixtures/document.pdf
#
set -euo pipefail

if [ -z "${1:-}" ]; then
  echo "Usage: $0 <chemin/vers/fichier>" >&2
  exit 1
fi

FILE_PATH="$1"

# Charge .env si présent pour récupérer les identifiants
if [ -f .env ]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

: "${BROWSERSTACK_USERNAME:?BROWSERSTACK_USERNAME manquant (voir .env)}"
: "${BROWSERSTACK_ACCESS_KEY:?BROWSERSTACK_ACCESS_KEY manquant (voir .env)}"

echo "Upload de $FILE_PATH vers BrowserStack (media)..."
curl -s -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \
  -X POST "https://api-cloud.browserstack.com/app-automate/upload-media" \
  -F "file=@$FILE_PATH"
echo ""
echo "→ Copiez la valeur \"media_url\" (media://...) dans BROWSERSTACK_MEDIA (.env)"
