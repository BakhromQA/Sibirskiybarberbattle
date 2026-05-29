@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo  Сибирский Барбер Баттл — локальный просмотр
echo  Папка: %CD%
echo.
where python >nul 2>&1
if errorlevel 1 (
  echo  ОШИБКА: Python не найден. Установите с https://www.python.org/
  echo  При установке отметьте "Add python to PATH".
  pause
  exit /b 1
)
start "" "http://127.0.0.1:3000/"
python serve.py
if errorlevel 1 pause
