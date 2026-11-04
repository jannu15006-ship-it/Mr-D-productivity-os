@echo off
cd /d "%~dp0"
title Mr D - Create Public Internet Share Link
cls
echo ===================================================================
echo               MR D - PUBLIC INTERNET SHARE LINK
echo ===================================================================
echo.
echo Make sure your server is running (start-server.bat)!
echo.
echo Connecting to secure HTTPS tunnel... (No account or install needed)
echo.
ssh -o StrictHostKeyChecking=no -p 443 -R0:localhost:4173 a.pinggy.io
pause
