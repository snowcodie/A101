@echo off
REM Digital Ocean Deployment Setup Script for Windows
REM Run this script to prepare your app for deployment

echo.
echo ========================================
echo Algorithm Visualizer - Deployment Setup
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js 20+ first.
    pause
    exit /b 1
)

echo [OK] Node.js version:
node --version
echo.

REM Check if Docker is installed (optional)
where docker >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Docker version:
    docker --version
    echo.
) else (
    echo [INFO] Docker not installed (optional for local testing)
    echo.
)

REM Install dependencies
echo [STEP 1/2] Installing dependencies...
call npm ci
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)
echo [OK] Dependencies installed
echo.

REM Build the application
echo [STEP 2/2] Building the application...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Build failed. Please fix errors before deploying.
    pause
    exit /b 1
)
echo [OK] Build successful!
echo.

REM Test Docker if available
where docker >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo.
    set /p DOCKER_TEST="Do you want to test the Docker build? (Y/N): "
    if /i "%DOCKER_TEST%"=="Y" (
        echo.
        echo Building Docker image...
        docker build -t algo-visualizer .
        if %ERRORLEVEL% EQU 0 (
            echo [OK] Docker build successful!
            echo.
            echo To test locally, run:
            echo   docker run -p 3000:3000 algo-visualizer
            echo Or use:
            echo   docker-compose up
        ) else (
            echo [ERROR] Docker build failed
        )
    )
)

echo.
echo ========================================
echo   Deployment Ready!
echo ========================================
echo.
echo Next steps:
echo   1. Commit changes: git add . ^&^& git commit -m "Add deployment config"
echo   2. Push to GitHub: git push origin main
echo   3. Follow DIGITAL_OCEAN_DEPLOY.md for deployment
echo.
echo Quick deploy options:
echo   - App Platform (Easiest): https://cloud.digitalocean.com/apps
echo   - Droplet with Docker: See DIGITAL_OCEAN_DEPLOY.md
echo.
pause
