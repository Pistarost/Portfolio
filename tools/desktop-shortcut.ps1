# Puts "Portfolio" on the desktop of this PC: it opens the finished site in the browser, without a black window.
#   powershell -NoProfile -ExecutionPolicy Bypass -File tools\desktop-shortcut.ps1
# The site is served from this folder, so a new build shows up by itself. Nothing is published.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$node = (Get-Command node).Source
$link = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path ([Environment]::GetFolderPath('Desktop')) 'Portfolio.lnk'))
$link.TargetPath = Join-Path $env:SystemRoot 'System32\conhost.exe'
$link.Arguments = '--headless "' + $node + '" tools\serve.mjs --open --rest 180'
$link.WorkingDirectory = $root
$link.IconLocation = Join-Path $PSScriptRoot 'portfolio.ico'
$link.Description = 'Opens the portfolio from this PC'
$link.Save()
Write-Host "Made $($link.FullName)"
