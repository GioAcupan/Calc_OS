@echo off
cd /d "%~dp0"
echo Use only on a trusted private Wi-Fi network.
echo Other devices on your network can access the built lessons until you press Ctrl+C.
echo Your saved progress lives in your own browser. Back it up in Settings to transfer it.
echo On your phone, open the Network address shown below while this window stays open.
echo This HTTP preview needs a connection to the laptop. Offline installation needs HTTPS.
echo.
if not exist node_modules\vite\bin\vite.js (
  call npm ci
  if errorlevel 1 goto failed
)
if not exist dist\index.html (
  call npm run build
  if errorlevel 1 goto failed
)
call npm run preview -- --host 0.0.0.0 --port 4174 --strictPort
if errorlevel 1 goto failed
exit /b 0
:failed
echo Check the message above. The preview may already be running.
pause
exit /b 1
