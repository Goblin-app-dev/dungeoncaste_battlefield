# Stops the game server on port 12001, copies the save to server-data/backups, and starts it again from the main folder.
# GAME_FOLDER is the main folder (not a worktree). Anyone playing is cut off for a few seconds and signs in again.
$ErrorActionPreference='Stop'
$M = if ($env:GAME_FOLDER) { $env:GAME_FOLDER } else { Join-Path $HOME 'Documents\friendly-adventure-dashboard' }
$old=(Get-NetTCPConnection -LocalPort 12001 -State Listen | Select-Object -First 1).OwningProcess
$cmd=(Get-CimInstance Win32_Process -Filter "ProcessId=$old").CommandLine
if($cmd -notmatch 'server/start\.mjs'){ throw "Port 12001 is not the game: $cmd" }
Stop-Process -Id $old -Force
Start-Sleep -Seconds 1
$stamp=Get-Date -Format 'yyyyMMdd-HHmmss'
try { Copy-Item "$M\server-data\realm.json" "$M\server-data\backups\realm-before-update-$stamp.json"; "backed up $stamp" }
finally {
  Start-Process -FilePath 'C:\Program Files\nodejs\node.exe' -ArgumentList 'server/start.mjs' -WorkingDirectory $M -WindowStyle Hidden -RedirectStandardOutput "$M\server-data\server.log" -RedirectStandardError "$M\server-data\server-errors.log"
}
