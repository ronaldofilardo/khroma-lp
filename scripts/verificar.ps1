$ErrorActionPreference = 'Stop'

Write-Host '==> TypeScript (rtk tsc)'
rtk tsc
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host '==> ESLint (rtk lint)'
rtk lint
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host '==> Vitest (pnpm test)'
pnpm test
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host '==> Next.js Build (pnpm build)'
pnpm build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host '==> Gate STE-DEV Trilha L: VERDE'
