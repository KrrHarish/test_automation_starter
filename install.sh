#!/usr/bin/env bash
# Installs everything listed in requirements.txt (macOS / Linux).
set -e
cd "$(dirname "$0")"

echo "==> Checking prerequisites"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed. Get it from https://nodejs.org (v20+), then re-run." >&2
  exit 1
fi
NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "Node.js $NODE_MAJOR found; version 20 or newer is required." >&2
  exit 1
fi
echo "Node $(node -v), npm $(npm -v)"

echo "==> Installing npm packages from requirements.txt"
PACKAGES=$(grep -vE '^\s*(#|$)' requirements.txt | tr '\n' ' ')
npm install --save-dev $PACKAGES

echo "==> Installing Playwright's Chromium browser"
npx playwright install chromium

echo "==> Verifying Cypress"
npx cypress verify

echo ""
echo "All set. Try:"
echo "  npm run pw:test        # Playwright (Gherkin)"
echo "  npm run codecept:test  # CodeceptJS"
echo "  npm run selenium:test  # Selenium + axios"
echo "  npm run cy:run         # Cypress (headless, Chrome)"
