$ErrorActionPreference = 'Stop'

Write-Host '==> TypeScript (rtk tsc)'
rtk tsc
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host '==> ESLint (rtk lint)'
rtk lint
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host '==> Vitest (rtk test)'
rtk test
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host '==> Next.js Build (rtk build)'
rtk build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host '==> Gate STE-DEV Trilha L: VERDE'
