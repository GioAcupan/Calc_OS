@echo off
cd /d "%~dp0"
if not exist node_modules\vite\bin\vite.js (
  call npm ci
  if errorlevel 1 goto failed
)
if not exist dist\index.html (
  call npm run build
  if errorlevel 1 goto failed
)
node launch.mjs %1
if errorlevel 1 goto failed
exit /b 0
:failed
echo Unable to launch CalcOS. Check the message above.
pause
exit /b 1
