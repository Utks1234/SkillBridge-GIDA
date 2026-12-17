@echo off
title Deploy SkillBridge GIDA to Vercel
cd /d "%~dp0"
echo ========================================================
echo  SkillBridge GIDA - Vercel Production Deployment
echo  Repo: https://github.com/Utks1234/SkillBridge-GIDA
echo ========================================================
echo.
echo [1/2] Checking Vercel CLI authentication...
call npx --yes vercel whoami
if %ERRORLEVEL% NEQ 0 (
    echo Please log in to your Vercel account in the browser...
    call npx --yes vercel login
)
echo.
echo [2/2] Building and deploying to Vercel Production...
call npx --yes vercel --prod --scope utkarshgkp982-3450s-projects
echo.
pause
