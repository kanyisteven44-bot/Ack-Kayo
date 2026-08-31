Write-Host "Running ACK KAYO setup..." -ForegroundColor Cyan

if (-Not (Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Host "npm not found. Please install Node.js (https://nodejs.org/) and try again." -ForegroundColor Yellow
  exit 1
}

Push-Location -Path "$(Split-Path -Parent $MyInvocation.MyCommand.Definition)\..\"
Write-Host "Installing npm dependencies..." -ForegroundColor Cyan
npm install

if ($LASTEXITCODE -ne 0) {
  Write-Host "npm install failed. Check output above." -ForegroundColor Red
  Pop-Location
  exit $LASTEXITCODE
}

Write-Host "Installation complete. Start the Expo dev server with: npx expo start" -ForegroundColor Green
Pop-Location
