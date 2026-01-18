@echo off
echo ==========================================
echo Starting Any Loans Local Setup...
echo ==========================================
echo.
echo 1. Checking for Node Modules...
if not exist node_modules (
    echo Installing libraries...
    call npm install
) else (
    echo Libraries already installed.
)
echo.
echo 2. Launching Application...
call npm start
pause