$ErrorActionPreference = "Stop"

$RepoUrl = if ($env:T3_REINS_REPO_URL) { $env:T3_REINS_REPO_URL } else { "https://github.com/Hanwen-Jiang/t3-reins.git" }
$InstallDir = if ($env:T3_REINS_INSTALL_DIR) { $env:T3_REINS_INSTALL_DIR } else { Join-Path $HOME ".t3-reins-app" }
$Branch = if ($env:T3_REINS_BRANCH) { $env:T3_REINS_BRANCH } else { "main" }

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  throw "Missing required tool 'git'. Please install Git for Windows first."
}
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw "Missing required tool 'node'. Please install Node.js >= 22.16.0 first."
}

$nodeVer = (& node -p "process.versions.node").Trim()
$parts = $nodeVer.Split(".")
$major = [int]$parts[0]
$minor = [int]$parts[1]
if ($major -lt 22 -or ($major -eq 22 -and $minor -lt 16)) {
  throw "Node.js >= 22.16.0 is required (found v$nodeVer)."
}

function Invoke-Pnpm {
  param([string[]]$PnpmArgs)
  if (Get-Command pnpm -ErrorAction SilentlyContinue) {
    & pnpm @PnpmArgs
  } elseif (Get-Command corepack -ErrorAction SilentlyContinue) {
    & corepack pnpm @PnpmArgs
  } else {
    & npx --yes pnpm@10 @PnpmArgs
  }
  if ($LASTEXITCODE -ne 0) {
    throw "pnpm failed with exit code $LASTEXITCODE"
  }
}

if (Test-Path -LiteralPath (Join-Path $InstallDir ".git")) {
  Write-Host "Updating T3 Reins in $InstallDir..."
  & git -C $InstallDir fetch origin $Branch
  & git -C $InstallDir checkout $Branch
  & git -C $InstallDir pull --ff-only origin $Branch
} else {
  Write-Host "Cloning T3 Reins into $InstallDir..."
  & git clone --branch $Branch --depth 1 $RepoUrl $InstallDir
}

Push-Location $InstallDir
try {
  Invoke-Pnpm @("install")
  Invoke-Pnpm @("run", "build")
  & node --experimental-strip-types ./bin/t3-reins.mjs service install
  if ($LASTEXITCODE -ne 0) {
    throw "service install failed with exit code $LASTEXITCODE"
  }
} finally {
  Pop-Location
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

Write-Host ""
Write-Host "T3 Reins installed!"
Write-Host "  Web Console:  http://127.0.0.1:18789/reins"
Write-Host "  Terminal TUI: t3-reins tui"
