@echo off
cd /d "%~dp0"
echo.
echo Iniciando Adonys Mods...
echo Abre http://localhost:5500 en tu navegador.
echo.
python -m http.server 5500
pause
