# 🐠 Aquarium Control - Android App

A voice-controlled aquarium management app with "Hey Google" style wake word detection.

## Features

✅ **Voice Control** - Control devices with voice commands  
✅ **Wake Word Detection** - Say "Hello Google" or "Hey Aquarium" to activate  
✅ **4 Device Controls** - Light, Backlight, Pump, Air  
✅ **Auto Mode** - Automated control mode  
✅ **Premium Dark UI** - Beautiful glassmorphism design  
✅ **No Toggle Buttons** - Tap cards directly to control  

## Device Configuration

The app controls devices by sending HTTP requests to specific URLs (e.g., to an ESP8266/ESP32).

To configure your device URLs:
1. Open `src/App.jsx`
2. Locate the `DEVICE_CONFIG` object at the top of the file
3. Update the IP addresses and paths for your devices:

```javascript
const DEVICE_CONFIG = {
  light: {
    on: 'http://192.168.4.1/light/on',
    off: 'http://192.168.4.1/light/off'
  },
  // ... update other devices
};
```

**Note:** The app is configured to allow cleartext traffic (HTTP) for local network devices.

## Voice Commands

### Wake Words
- "Hello Google"
- "Hey Google"
- "Hello Aquarium"
- "Hey Aquarium"

### Individual Device Commands
After saying the wake word, you can say:
- "Turn on light" / "Light on"
- "Turn off light" / "Light off"
- "Turn on backlight" / "Backlight on"
- "Turn off backlight" / "Backlight off"
- "Turn on pump" / "Pump on"
- "Turn off pump" / "Pump off"
- "Turn on air" / "Air on"
- "Turn off air" / "Air off"

### Bulk Commands
- "Turn all on" / "All on" / "Everything on"
- "Turn all off" / "All off" / "Everything off"

### Auto Mode
- "Auto mode on" / "Enable auto" / "Start auto"
- "Auto mode off" / "Disable auto" / "Stop auto"

## Google Assistant Integration

You can connect this app to Google Assistant using **App Shortcuts** and **Routines**.

### 1. App Shortcuts
- Long-press the app icon on your home screen.
- You will see shortcuts for **Light ON/OFF** and **Pump ON/OFF**.
- You can drag these shortcuts to your home screen for 1-tap control.

### 2. "Hey Google" Routines
To control devices with "Hey Google" (even when the app is closed):

1. Open **Google Home** app (or Google App).
2. Go to **Routines** → **New Routine**.
3. **Starter:** "When I say..." → "Turn on aquarium light".
4. **Action:** "Try adding your own" → Type: `aquarium://light/on`
   *(Note: You might need to use an app like "Action Blocks" if the direct link doesn't work on your specific Android version, or simply set the action to "Open App" and use the in-app voice).*

**Supported Deep Links:**
- `aquarium://light/on`
- `aquarium://light/off`
- `aquarium://pump/on`
- `aquarium://pump/off`
- `aquarium://backlight/on`
- `aquarium://backlight/off`
- `aquarium://air/on`
- `aquarium://air/off`

## 📱 Building the Android App

### Prerequisites

1. **Install Android Studio**
   - Download from: https://developer.android.com/studio
   - Install Android SDK (API 33 or higher recommended)

2. **Install Java Development Kit (JDK)**
   - JDK 17 or higher
   - Download from: https://www.oracle.com/java/technologies/downloads/

3. **Set Environment Variables**
   ```
   ANDROID_HOME = C:\Users\YourName\AppData\Local\Android\Sdk
   JAVA_HOME = C:\Program Files\Java\jdk-17
   ```

### Build Steps

#### Step 1: Build the Web App
```bash
npm run build
```

#### Step 2: Sync with Android
```bash
npx cap sync android
```

#### Step 3: Open in Android Studio
```bash
npm run android:open
```
Or manually:
```bash
npx cap open android
```

#### Step 4: Build APK in Android Studio

1. In Android Studio, go to **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. Wait for the build to complete
3. Click **locate** to find your APK file
4. The APK will be in: `android/app/build/outputs/apk/debug/app-debug.apk`

#### Step 5: Install on Android Device

**Option A: USB Connection**
1. Enable **Developer Options** on your Android phone
2. Enable **USB Debugging**
3. Connect phone to computer
4. In Android Studio, click the **Run** button (green play icon)

**Option B: APK File**
1. Copy `app-debug.apk` to your phone
2. Open the file on your phone
3. Allow installation from unknown sources if prompted
4. Install the app

## 🎤 Microphone Permissions

The app will ask for microphone permission when you first open it. You must grant this permission for voice control to work.

If voice recognition doesn't work:
1. Go to **Settings** → **Apps** → **Aquarium Control**
2. Go to **Permissions**
3. Enable **Microphone** permission

## 🔧 Development

### Run Web Version Locally
```bash
npm run dev
```
Open http://localhost:5173

### Update Android App After Changes
```bash
npm run android:build
```

### View Android Logs
In Android Studio, open **Logcat** to see console logs and errors.

## 📦 Project Structure

```
New Voice/
├── src/
│   ├── components/
│   │   ├── DeviceCard.jsx       # Device control cards
│   │   ├── DeviceCard.css
│   │   ├── VoiceAssistant.jsx   # Voice recognition logic
│   │   └── VoiceAssistant.css
│   ├── App.jsx                  # Main app component
│   ├── App.css
│   ├── index.css                # Global styles
│   └── main.jsx
├── android/                     # Android native project
├── public/
├── capacitor.config.json        # Capacitor configuration
└── package.json
```

## 🐛 Troubleshooting

### Voice Recognition Not Working
- Check microphone permissions in app settings
- Make sure you're saying the wake word clearly
- Check Android Logcat for errors
- Try restarting the app

### App Won't Build
- Make sure Android Studio is installed
- Check that ANDROID_HOME is set correctly
- Run `npx cap sync android` again
- Clean and rebuild in Android Studio

### APK Won't Install
- Enable "Install from unknown sources" in Android settings
- Make sure you have enough storage space
- Try uninstalling any previous version first

## 📄 License

MIT License - Feel free to use and modify!

## 🤝 Support

For issues or questions, check the console logs in Android Studio's Logcat.
