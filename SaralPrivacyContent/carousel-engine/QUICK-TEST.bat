@echo off
echo.
echo ============================================
echo   SARALPRIVACY CAROUSEL ENGINE
echo   Quick Setup and Test
echo ============================================
echo.

echo [1/4] Installing dependencies...
call npm install
if %ERRORLEVEL% neq 0 (
    echo [ERROR] npm install failed
    pause
    exit /b 1
)

echo.
echo [2/4] Checking environment...
if not exist .env.local (
    echo [WARNING] .env.local not found!
    echo Creating from template...
    copy .env.example .env.local
    echo.
    echo [ACTION REQUIRED] Edit .env.local and add your OPENROUTER_API_KEY
    echo Get your key at: https://openrouter.ai/keys
    echo.
    pause
)

echo.
echo [3/4] Running quick validation...
call npx tsx scripts/quick-test.ts
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Validation failed
    pause
    exit /b 1
)

echo.
echo [4/4] Starting development server...
echo.
echo ============================================
echo   STARTING SERVER...
echo   Open http://localhost:3000 in your browser
echo ============================================
echo.

call npm run dev
