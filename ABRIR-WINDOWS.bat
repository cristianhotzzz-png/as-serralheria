@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Instale o Node.js 22 ou superior em https://nodejs.org/ e tente novamente.
  pause
  exit /b 1
)
echo Abra http://127.0.0.1:3000 no navegador. Mantenha esta janela aberta.
if exist .env (node --env-file=.env server.mjs) else (node server.mjs)
pause
