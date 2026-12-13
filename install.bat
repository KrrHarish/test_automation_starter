@echo off
REM Installs everything listed in requirements.txt (Windows).
setlocal EnableDelayedExpansion
cd /d "%~dp0"

echo ==^> Checking prerequisites
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get it from https://nodejs.org ^(v20+^), then re-run.
  exit /b 1
)
for /f "delims=" %%v in ('node -p "process.versions.node.split('.')[0]"') do set NODE_MAJOR=%%v
if !NODE_MAJOR! LSS 20 (
  echo Node.js !NODE_MAJOR! found; version 20 or newer is required.
  exit /b 1
)
for /f "delims=" %%v in ('node -v') do echo Node %%v

echo ==^> Installing npm packages from requirements.txt
set PACKAGES=
for /f "usebackq eol=# tokens=*" %%p in ("requirements.txt") do set PACKAGES=!PACKAGES! %%p
call npm install --save-dev !PACKAGES!
if errorlevel 1 exit /b 1

echo ==^> Installing Playwright's Chromium browser
call npx playwright install chromium

echo ==^> Verifying Cypress
call npx cypress verify

echo.
echo All set. Try:
echo   npm run pw:test        - Playwright (Gherkin)
echo   npm run codecept:test  - CodeceptJS
echo   npm run selenium:test  - Selenium + axios
echo   npm run cy:run         - Cypress (headless, Chrome)
endlocal
