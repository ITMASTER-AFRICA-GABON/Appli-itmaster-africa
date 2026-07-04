#!/usr/bin/env bash
set -euo pipefail

# Met à jour DATABASE_URL pour utiliser le user/passe et la base corrects.
# Base: itmaster-africa
# User: fortune
# Password: Fortune1234

ENV_FILE=".env"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Fichier $ENV_FILE introuvable" >&2
  exit 1
fi

# Remplace la ligne DATABASE_URL
perl -0777 -i -pe 's/^DATABASE_URL="[^"]*"/DATABASE_URL="mysql:\/\/fortune:Fortune1234@localhost:3306\/itmaster-africa"/m' "$ENV_FILE"

echo "DATABASE_URL mis à jour dans .env"

echo "Relance:"
echo "  npm run db:reset && npm run db:seed"
