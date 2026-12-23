$ErrorActionPreference = 'Stop'
$voice = 'fr_FR-siwis-medium'
$installDir = Join-Path $env:LOCALAPPDATA 'MonCarnetCuisine\Piper'
$venvDir = Join-Path $installDir 'venv'
$dataDir = Join-Path $installDir 'voices'
$python = Join-Path $venvDir 'Scripts\python.exe'

Write-Host 'Installation de Piper pour Mon Carnet de Cuisine...' -ForegroundColor Cyan
if (-not (Get-Command py -ErrorAction SilentlyContinue)) {
  throw 'Python 3 est requis. Installez Python depuis python.org, cochez « Add Python to PATH », puis relancez ce fichier.'
}
New-Item -ItemType Directory -Force -Path $installDir, $dataDir | Out-Null
if (-not (Test-Path -LiteralPath $python)) {
  & py -3 -m venv $venvDir
  if ($LASTEXITCODE -ne 0) { throw 'La création de l’environnement Python a échoué.' }
}
& $python -m pip install --upgrade 'piper-tts[http]'
if ($LASTEXITCODE -ne 0) { throw 'L’installation de Piper a échoué.' }
& $python -m piper_tts.download_voices --data-dir $dataDir $voice
if ($LASTEXITCODE -ne 0) { throw 'Le téléchargement de la voix française a échoué.' }
Write-Host "Piper et la voix française sont prêts dans $installDir" -ForegroundColor Green
Write-Host 'Lancez maintenant « demarrer-piper.bat » dans ce dossier.'
Read-Host 'Appuyez sur Entrée pour fermer'
