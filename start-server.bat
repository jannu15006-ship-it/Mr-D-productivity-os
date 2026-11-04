@echo off
cd /d "%~dp0"
title Mr D - Productivity OS App Server
cls
echo ===================================================================
echo               MR D - GAMIFIED PRODUCTIVITY OS (PWA)
echo ===================================================================
echo.

:: Detect current active IPv4 address
for /f "tokens=4" %%a in ('route print ^| findstr 0.0.0.0.*0.0.0.0 ^| findstr /v "0.0.0.0  0.0.0.0"') do (
    set LOCAL_IP=%%a
    goto :ip_found
)
:ip_found

echo  =================================================================
echo   HOW TO OPEN AND INSTALL AS AN APP:
echo  =================================================================
echo.
echo   * On THIS PC / Laptop:
echo     Open in Chrome or Edge:  http://localhost:4173
echo     Click the "Install App" button in the header or address bar!
echo.
if defined LOCAL_IP (
echo   * On your MOBILE PHONE (Same Wi-Fi network):
echo     Open in Chrome / Safari: http://%LOCAL_IP%:4173
echo     Tap "Install App" or Share -^> "Add to Home Screen"!
)
echo.
echo  =================================================================
echo   Starting Mr D server... Press Ctrl+C anytime to stop.
echo  =================================================================
echo.

npm run dev -- --host
pause
