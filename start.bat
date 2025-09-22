@echo off
echo ========================================
echo    IPTV Premium - Installation
echo ========================================
echo.

echo Installation des dependances...
call npm install

echo.
echo Demarrage du serveur de developpement...
echo Le site sera accessible sur http://localhost:3000
echo.

call npm start

pause
