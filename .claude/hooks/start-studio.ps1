# SessionStart hook: start Office Comedy Studio in the background if it is not
# already running. Never opens a browser, never touches .env, prints one status
# line for Claude Code (systemMessage). Log: runtime/studio/autostart.log
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$port = if ($env:STUDIO_PORT) { [int]$env:STUDIO_PORT } else { 5178 }
$url = "http://127.0.0.1:$port"
# HTTPS virtual host (npm run studio:cert) — shown when its certificate exists.
$httpsName = if ($env:STUDIO_HTTPS_HOST) { $env:STUDIO_HTTPS_HOST } else { 'office-comedy.ai' }
if (Test-Path (Join-Path $root "runtime\certs\$httpsName.crt")) { $url = "https://$httpsName (hoặc $url)" }

function Test-StudioPort {
  $client = New-Object System.Net.Sockets.TcpClient
  try {
    $task = $client.ConnectAsync('127.0.0.1', $port)
    return ($task.Wait(400) -and $client.Connected)
  } catch { return $false } finally { $client.Close() }
}

function Write-Status([string]$text) {
  @{ systemMessage = $text } | ConvertTo-Json -Compress | Write-Output
}

try {
  if (Test-StudioPort) { Write-Status "Studio đang chạy: $url"; exit 0 }

  $logDir = Join-Path $root 'runtime\studio'
  New-Item -ItemType Directory -Force -Path $logDir | Out-Null
  $log = Join-Path $logDir 'autostart.log'

  # Build the UI, then run Studio under studio/supervise.mjs (restarts it if
  # it crashes). Hidden window, detached from this hook and from the Claude
  # app, so closing a preview pane or session does not stop it. Log appends.
  Start-Process -FilePath "$env:SystemRoot\System32\cmd.exe" `
    -ArgumentList '/c', "node studio\build.mjs >> `"$log`" 2>&1 && node studio\supervise.mjs >> `"$log`" 2>&1" `
    -WorkingDirectory $root -WindowStyle Hidden | Out-Null

  Write-Status "Đang khởi động Studio nền: $url (log: runtime/studio/autostart.log)"
} catch {
  Write-Status "Không tự khởi động được Studio: $($_.Exception.Message). Chạy tay: npm run studio"
}
exit 0
