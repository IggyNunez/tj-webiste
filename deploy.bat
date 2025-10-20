@echo off
echo ========================================
echo  Lovely Dark ^& Deep - Firebase Deploy
echo ========================================
echo.

REM Check if Firebase CLI is installed
where firebase >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Firebase CLI not found!
    echo.
    echo Installing Firebase CLI...
    npm install -g firebase-tools
    echo.
)

REM Check if logged in
echo Checking Firebase login status...
firebase projects:list >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Please login to Firebase...
    firebase login
)

echo.
echo ========================================
echo  Deploying to Firebase...
echo ========================================
echo.

firebase deploy --only hosting

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo  SUCCESS! Your site is now live!
    echo ========================================
    echo.
    echo Check your Firebase Console for the URL
    echo.
) else (
    echo.
    echo ========================================
    echo  Deployment failed!
    echo ========================================
    echo.
    echo Please check the error messages above
    echo and ensure you've configured .firebaserc
    echo with your project ID.
    echo.
)

pause
