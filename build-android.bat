@echo off
echo ========================================
echo   Aquarium Control - Android Builder
echo ========================================
echo.

echo [1/3] Building web app...
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Build failed!
    pause
    exit /b 1
)
echo ✓ Web app built successfully
echo.

echo [2/3] Syncing to Android...
call npx cap sync android
if %errorlevel% neq 0 (
    echo ERROR: Sync failed!
    pause
    exit /b 1
)
echo ✓ Synced to Android
echo.

echo [3/3] Opening Android Studio...
call npx cap open android
echo.

echo ========================================
echo   Next Steps:
echo ========================================
echo 1. Wait for Gradle sync in Android Studio
echo 2. Click: Build → Build APK(s)
echo 3. Wait for build to complete
echo 4. Click 'locate' to find your APK
echo.
echo APK Location:
echo android\app\build\outputs\apk\debug\app-debug.apk
echo ========================================
pause
