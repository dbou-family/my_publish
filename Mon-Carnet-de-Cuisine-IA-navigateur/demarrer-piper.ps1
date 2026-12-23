$ErrorActionPreference = 'Stop'
$installDir = Join-Path $env:LOCALAPPDATA 'MonCarnetCuisine\Piper'
$python = Join-Path $installDir 'venv\Scripts\python.exe'
$dataDir = Join-Path $installDir 'voices'
if (-not (Test-Path -LiteralPath $python)) {
  Write-Host 'Piper ne semble pas encore installé. Lancez installer-piper.ps1 en premier.' -ForegroundColor Yellow
  Read-Host 'Appuyez sur Entrée pour fermer'
  exit 1
}
$env:PIPER_DATA_DIR = $dataDir
$env:PIPER_VOICE_ID = 'fr_FR-siwis-medium'
& $python (Join-Path $PSScriptRoot 'piper-local-server.py')
