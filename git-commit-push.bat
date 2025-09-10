@echo off
:: --- Git add/commit/push script ---
:: Check if a commit message was provided
if "%~1"=="" (
    echo Please provide a commit message
    echo Example: git-commit-push.bat "Updated parallax background"
    exit /b 1
)

:: Add all files
git add -A

:: Commit with the message
git commit -m "%~1"

:: Push to the current branch
git push

echo.
echo ✅ All changes have been committed and pushed!
pause
