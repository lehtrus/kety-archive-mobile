@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  start "Servidor KETY ARCHIVE" /min cmd /c "py -m http.server 8000"
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (start "Servidor KETY ARCHIVE" /min cmd /c "python -m http.server 8000") else (
    echo Python nao encontrado. Abra index.html diretamente no navegador.
    pause
    start "" "%~dp0index.html"
    exit /b
  )
)
timeout /t 2 >nul
start "" "http://localhost:8000"
