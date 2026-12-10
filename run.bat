@echo off
cd /d "%~dp0"
echo Installing dependencies...
call npm install
echo Starting SkillBridge (production mode) at http://localhost:3000
call npm run prod
pause
