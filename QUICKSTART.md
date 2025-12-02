# 🚀 Quick Start Guide - Build Android APK

## ⚡ Fast Track to APK

### 1️⃣ Install Android Studio
- Download: https://developer.android.com/studio
- Install with default settings
- Open Android Studio once to complete setup

### 2️⃣ Open Project in Android Studio
Run this command:
```bash
npm run android:open
```

### 3️⃣ Build APK
In Android Studio:
1. Wait for Gradle sync to finish (bottom right corner)
2. Click **Build** menu → **Build Bundle(s) / APK(s)** → **Build APK(s)**
3. Wait 2-3 minutes for build to complete
4. Click **locate** in the notification to find your APK

### 4️⃣ Install on Phone
Your APK is located at:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

**Transfer to phone:**
- Email it to yourself
- Upload to Google Drive
- Use USB cable
- Use ADB: `adb install app-debug.apk`

**Install:**
1. Open APK file on phone
2. Allow "Install from unknown sources" if asked
3. Tap Install
4. Open "Aquarium Control" app
5. Grant microphone permission when asked

### 5️⃣ Configure Device URLs
The app is set to control devices at `192.168.4.1` by default.
To change this:
1. Edit `src/App.jsx`
2. Update `DEVICE_CONFIG` with your device IPs
3. Rebuild: `npm run android:build`

## 🎤 Using the App

1. **Open the app** - Microphone starts listening automatically
2. **Say wake word** - "Hello Google" or "Hey Aquarium"
3. **Give command** - "Turn on light", "Turn all off", etc.
4. **Done!** - Command executes, app returns to listening mode

## ⚠️ Common Issues

**"Gradle sync failed"**
- Wait and let it finish
- Click "Sync Now" if prompted
- Restart Android Studio

**"SDK not found"**
- In Android Studio: Tools → SDK Manager
- Install Android SDK Platform 33 or higher

**"Build failed"**
- Clean project: Build → Clean Project
- Rebuild: Build → Rebuild Project

**Voice not working on phone**
- Grant microphone permission in app settings
- Check that microphone works in other apps
- Restart the app

## 📱 Test Without Building

You can test the web version first:
```bash
npm run dev
```
Open http://localhost:5173 in Chrome

## 🔄 Update App After Code Changes

```bash
npm run android:build
```

Then rebuild APK in Android Studio.

---

**Need help?** Check the full README.md for detailed instructions.
