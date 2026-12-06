$ErrorActionPreference = "Stop"

$ReleaseUrl = if ($env:T3_REINS_RELEASE_URL) { $env:T3_REINS_RELEASE_URL } else { "https://github.com/Hanwen-Jiang/t3-reins/releases/latest/download/t3-reins-latest.zip" }
$InstallDir = if ($env:T3_REINS_INSTALL_DIR) { $env:T3_REINS_INSTALL_DIR } else { Join-Path $HOME ".t3-reins-app" }
$RuntimeDir = if ($env:T3_REINS_RUNTIME_DIR) { $env:T3_REINS_RUNTIME_DIR } else { Join-Path (Join-Path (Join-Path $HOME ".t3-reins") "runtime") "node" }
$NodeVersion = "v22.16.0"

function Test-NodeMeetsMin {
  param([string]$ExePath)
  if (-not $ExePath -or -not (Test-Path -LiteralPath $ExePath)) { return $false }
  try {
    $ver = (& $ExePath -p "process.versions.node" 2>$null).Trim()
    if (-not $ver) { return $false }
    $parts = $ver.Split(".")
    $major = [int]$parts[0]
    $minor = [int]$parts[1]
    return ($major -gt 22 -or ($major -eq 22 -and $minor -ge 16))
  } catch {
    return $false
  }
}

function Resolve-OrInstallNode {
  $sysCmd = Get-Command node -ErrorAction SilentlyContinue
  if ($sysCmd -and (Test-NodeMeetsMin $sysCmd.Source)) {
    return $sysCmd.Source
  }
  $portableExe = Join-Path $RuntimeDir "node.exe"
  if (Test-NodeMeetsMin $portableExe) {
    return $portableExe
  }

  $arch = if ($env:PROCESSOR_ARCHITECTURE -eq "ARM64") { "arm64" } else { "x64" }
  $nodeZipUrl = "https://nodejs.org/dist/$NodeVersion/node-$NodeVersion-win-$arch.zip"
  $tmpZip = Join-Path ([System.IO.Path]::GetTempPath()) ("t3-reins-node-" + [System.Guid]::NewGuid().ToString("N") + ".zip")
  $tmpDir = Join-Path ([System.IO.Path]::GetTempPath()) ("t3-reins-node-" + [System.Guid]::NewGuid().ToString("N"))

  Write-Host "Bootstrapping portable Node.js $NodeVersion (win-$arch) -> $RuntimeDir..."
  try {
    Invoke-WebRequest -Uri $nodeZipUrl -OutFile $tmpZip -UseBasicParsing
    Expand-Archive -LiteralPath $tmpZip -DestinationPath $tmpDir -Force
    $inner = Get-ChildItem -LiteralPath $tmpDir -Directory | Select-Object -First 1
    if (-not $inner) { throw "Unexpected Node.js zip layout." }
    if (Test-Path -LiteralPath $RuntimeDir) { Remove-Item -LiteralPath $RuntimeDir -Recurse -Force }
    New-Item -ItemType Directory -Path (Split-Path -Parent $RuntimeDir) -Force | Out-Null
    Move-Item -LiteralPath $inner.FullName -Destination $RuntimeDir -Force
  } finally {
    if (Test-Path -LiteralPath $tmpZip) { Remove-Item -LiteralPath $tmpZip -Force }
    if (Test-Path -LiteralPath $tmpDir) { Remove-Item -LiteralPath $tmpDir -Recurse -Force }
  }

  if (-not (Test-NodeMeetsMin $portableExe)) {
    throw "Downloaded Node.js runtime failed verification at $portableExe"
  }
  return $portableExe
}

$NodeExe = Resolve-OrInstallNode
$TmpZip = Join-Path ([System.IO.Path]::GetTempPath()) ("t3-reins-rel-" + [System.Guid]::NewGuid().ToString("N") + ".zip")
$TmpExtract = Join-Path ([System.IO.Path]::GetTempPath()) ("t3-reins-rel-" + [System.Guid]::NewGuid().ToString("N"))

try {
  Write-Host "Downloading prebuilt T3 Reins release from $ReleaseUrl..."
  Invoke-WebRequest -Uri $ReleaseUrl -OutFile $TmpZip -UseBasicParsing
  Expand-Archive -LiteralPath $TmpZip -DestinationPath $TmpExtract -Force

  $SourceRoot = Join-Path $TmpExtract "t3-reins"
  if (-not (Test-Path -LiteralPath $SourceRoot)) {
    $SourceRoot = $TmpExtract
  }

  if (-not (Test-Path -LiteralPath $InstallDir)) {
    New-Item -ItemType Directory -Path $InstallDir -Force | Out-Null
  }
  foreach ($sub in @("bin", "dist")) {
    $oldSub = Join-Path $InstallDir $sub
    if (Test-Path -LiteralPath $oldSub) { Remove-Item -LiteralPath $oldSub -Recurse -Force }
  }
  Copy-Item -Path (Join-Path $SourceRoot "*") -Destination $InstallDir -Recurse -Force
} finally {
  if (Test-Path -LiteralPath $TmpZip) { Remove-Item -LiteralPath $TmpZip -Force }
  if (Test-Path -LiteralPath $TmpExtract) { Remove-Item -LiteralPath $TmpExtract -Recurse -Force }
}

if ($env:T3_REINS_SKIP_SERVICE -ne "1") {
  $BinEntry = Join-Path (Join-Path $InstallDir "bin") "t3-reins.mjs"
  & $NodeExe --no-warnings $BinEntry service install
  if ($LASTEXITCODE -ne 0) {
    throw "service install failed with exit code $LASTEXITCODE"
  }

  $LocalBin = Join-Path (Join-Path $HOME ".local") "bin"
  $UserPath = [Environment]::GetEnvironmentVariable("Path", "User")
  if (-not $UserPath) { $UserPath = "" }
  $Entries = $UserPath.Split(";", [System.StringSplitOptions]::RemoveEmptyEntries)
  if (-not ($Entries -contains $LocalBin)) {
    $NextPath = (($Entries + $LocalBin) -join ";")
    [Environment]::SetEnvironmentVariable("Path", $NextPath, "User")
    $env:PATH = "$LocalBin;$env:PATH"
    Write-Host "Added $LocalBin to User PATH."
  }

  if ($env:T3_REINS_NO_OPEN -ne "1") {
    try { Start-Process "http://127.0.0.1:18789/reins" } catch {}
  }
}

Write-Host ""
Write-Host "T3 Reins installed cleanly -> $InstallDir"
Write-Host "  Open Web UI:  t3-reins open   (http://127.0.0.1:18789/reins)"
Write-Host "  Proxy Root:   http://127.0.0.1:18789/"
