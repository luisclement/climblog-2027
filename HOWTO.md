# LC-Coach ClimbLog — How-To Guide

## 1. Install on iPhone (Chrome)

1. Open **`https://luisclement.github.io/climblog-2027/`** in **Chrome** on your iPhone.
2. Tap the **Share** icon (square with upward arrow) in Chrome's top address bar.
3. Scroll down, tap **Add to Home Screen**, confirm the name **LC-Coach ClimbLog**, and tap **Add**.
4. Launch the app from your Home Screen icon.

> **Note on iPhone Audio:** Make sure the physical **Silent/Mute switch** on the side of your iPhone is turned **off** so Web Audio timer cues play clearly in the gym.

---

## 2. At-the-Gym Workflow

### Before Climbing
1. Open the **Plan** tab and select today's preset (or tap **Edit / Paste** to paste a custom brief).
2. H-tape your left middle and ring PIP joints and tap the **H-Tape Left PIPs** pill so it turns green (`ON`).
3. Tap **Start Session** when you are ready to begin tracking total training time.
   - *Tip:* If you were testing or showing the app to someone, **double-tap the `00:00` timer** in the top right to reset it back to `00:00`.

### Using the Rest Timer
1. Tap **`+1 min`** and/or **`+30s`** as many times as needed to stack your target rest (e.g., tap `+1 min` twice + `+30s` once for `02:30`).
2. Tap the green **Start** button to begin counting down (the button turns red and reads **Stop** while running).
3. Tap **Stop** at any time to cancel and reset to `00:00`.

### Logging Warm-Up & Boulders
1. Switch to the **Boulders** tab, run the **Warm-Up Timer** (or tap **Mark Complete**), and check off *Mobility*, *Extensors 2×15*, and *Easy Greens*.
2. Select the gym circuit color (**Green / Blue / Red / Black**), Font grade, Status (*Flash / Sent / DNF*), tries, and hold style, then tap **+ Log Boulder & Start Rest**.

### Running Fingerboard / Density Hangs
1. Switch to the **Hangs** tab and verify Edge (`20 mm`), Grip (*Open-Hand / 3FD*), Load (*BW*, *Feet Assisted*, or *Added Weight*), Duration (`25s`), and Rest (`180s`).
2. Tap **Start Hang Timer**:
   - **Click** = button confirmed, 3-second countdown starts.
   - **Rising 2-note chime** = `HANG NOW!` (pull on).
   - **Dying Pac-Man warble** = `SET COMPLETE!` (drop off; set auto-logs and starts your 3:00 rest).

### Finishing & Syncing to Your Coach
1. Switch to the **Finish** tab and enter your **Session RPE (1–10)**, **Left PIP Pain (0–10)**, and any notes.
2. Tap **Copy Coach Report (Paste to Gemini)** and paste it into your Gemini Climbing Coach chat to log the session into `Climbing_Training_Log_2027` and plan your next workout.
3. Optionally tap **Download CSV** to save a raw backup to Google Drive.
4. Before your next gym day, tap **Reset / New Session** to clear local storage.

---

## 3. Updating & Pushing Changes via Git

Whenever you download an updated `index.html`, `manifest.json`, `README.md`, or `HOWTO.md` into `I:\climblog-2027\`, push it from PowerShell:

```powershell
cd I:\climblog-2027
git add index.html manifest.json README.md HOWTO.md
git commit -m "Update LC-Coach ClimbLog app and docs"
git push
```

Wait ~1 minute for GitHub Pages to rebuild, then close and reopen **LC-Coach ClimbLog** on your iPhone.
