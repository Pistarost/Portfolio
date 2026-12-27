@echo off
rem Opens the finished site from this PC. Nothing is published. Close the window to stop it.
title Portfolio
cd /d "%~dp0"
node tools\serve.mjs --open
if errorlevel 1 pause
