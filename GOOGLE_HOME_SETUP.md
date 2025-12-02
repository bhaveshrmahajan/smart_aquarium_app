# 🏠 How to Connect to Google Home

Since this is a custom local app (not a cloud-hosted smart home service), we connect it to Google Assistant using **Routines** and **Deep Links**.

## 🔗 The Concept
1. You say "Hey Google, turn on light"
2. Google Assistant triggers a **Routine**
3. The Routine opens a specific link (`aquarium://light/on`)
4. Your app opens and instantly turns on the light

---

## 🛠️ Step-by-Step Setup

### 1. Install the App
Make sure you have installed the latest APK on your Android phone.

### 2. Create a Routine
1. Open the **Google Home** app (or the Google app).
2. Tap **Routines** (purple icon).
3. Tap the **+** button (or "New" / "Create").
4. **Add Starter:**
   - Tap **When I say to Google Assistant**
   - Type: `Turn on aquarium light` (or whatever phrase you want)
   - Tap **Add Starter**
5. **Add Action:**
   - Tap **Add action**
   - Scroll down to **Try adding your own**
   - Type exactly: `aquarium://light/on`
   - *(Alternative: If that doesn't work, try typing "Open Aquarium Control and turn on light")*
   - Tap **Done**
6. **Save** the routine.

### 3. Test It
- Say: *"Hey Google, turn on aquarium light"*
- Your phone should unlock (if needed), open the app, and toggle the light!

---

## 📝 List of Commands to Setup
You will need to create a separate Routine for each command you want.

| Command Phrase | Action URL |
|----------------|------------|
| "Turn on aquarium light" | `aquarium://light/on` |
| "Turn off aquarium light" | `aquarium://light/off` |
| "Turn on pump" | `aquarium://pump/on` |
| "Turn off pump" | `aquarium://pump/off` |
| "Turn on backlight" | `aquarium://backlight/on` |
| "Turn off backlight" | `aquarium://backlight/off` |
| "Turn on air" | `aquarium://air/on` |
| "Turn off air" | `aquarium://air/off` |

---

## ⚡ Alternative: Home Screen Shortcuts
For quick control without voice:
1. Go to your phone's home screen.
2. **Long press** the Aquarium Control app icon.
3. You will see a menu with **Light ON**, **Pump ON**, etc.
4. **Drag** these items onto your home screen.
5. Now you have 1-tap buttons for your devices!
