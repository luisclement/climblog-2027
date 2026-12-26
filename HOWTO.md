# LC-Coach ClimbLog — How-To Guide

This guide covers installing **LC-Coach ClimbLog** on your iPhone, using it during a gym session, feeding your logs back into your training plan, and pushing future updates.

---

## 1. Install on Your iPhone (Chrome)

1. Open **`https://luisclement.github.io/climblog-2027/`** in **Chrome** on your iPhone.
2. Tap the **Share** icon (square with an upward arrow) in Chrome's address bar.
3. Scroll down and tap **Add to Home Screen**.
4. Confirm the name **LC-Coach ClimbLog** and tap **Add**.
5. Launch the app from your Home Screen—it will open in full-screen standalone mode with the custom LC icon.

> **Tip:** If you ever update the app icon or title in `manifest.json`, iOS caches Home Screen shortcuts permanently. Delete the old Home Screen icon, open `https://luisclement.github.io/climblog-2027/?v=2` in Chrome, and re-add it to your Home Screen.

---

## 2. Gym Session Workflow

### Before You Climb (Plan Tab)
1. Open the **Plan** tab and select today's session from the **Quick Load Phase 1 Preset** dropdown (or tap **Edit / Paste** to paste a custom session brief).
2. Tape your left middle & ring PIPs and tap **H-Tape Left PIPs: OFF** in the top bar to switch it to **ON**.
3. Tap **Start Session** to begin the session clock.

### Warm-Up & Bouldering (Boulders Tab)
1. Tap **Start Warm-Up Timer** (or simply tap **Mark Complete** when finished) and check off Mobility, Extensors 2×15, and Easy Greens.
2. After each boulder, select the **Circuit** (Green, Blue, Red, Black), **Font Grade**, **Status** (Flash, Sent, DNF), **Tries**, and **Hold / Style**.
3. Tap **+ Log Boulder & Start Rest**—this timestamps the climb and automatically starts a `2:00` rest countdown.

### Density Hangs (Hangs Tab)
1. Set your **Edge Size** (e.g., `20 mm`), **Grip Type** (`Open-Hand / 3FD`), **Load Mode** (`Bodyweight`, `Feet Assisted`, or `Added Weight`), **Target Duration** (`25s`), and **Rest After Hang** (`180s`).
2. Tap **Start Hang Timer**. You will get a **3-second audio countdown** before the hang begins.
3. When the hang finishes, the app automatically logs the set, beeps, and starts your `3:00` rest timer.

### Strength & Core (Strength Tab)
1. Pick the exercise (e.g., Pull-Ups, Front-Lever Tuck Hold, Hollow-Body Hold), enter sets/reps/load, and tap **+ Log Strength / Core**.

---

## 3. Post-Session Sync (Finish Tab)

1. Open the **Finish** tab.
2. Enter your **Session RPE (1–10)**, **Left PIP Pain (0–10)**, **Indoor / Outdoor**, and any **Notes** (skin, energy, hard tries).
3. Tap **Copy Coach Report (Paste to Gemini)** and paste the copied summary into your coaching chat. Your coach will log the session into `Climbing_Training_Log_2027` and adjust your next session.
4. *(Optional)* Tap **Download CSV (for Google Drive)** to save a raw backup (`lc_coach_climblog_YYYY-MM-DD.csv`).
5. Before your next training day, tap **Reset / New Session** to clear the previous session from `localStorage`.

---

## 4. Customizing Today's Plan

On the **Plan** tab, tap **Edit / Paste** and enter one step per line using the `Title | Description` format:

```text
1. Warm-Up (~15 min) | Mobility, extensors 2x15, easy Greens into 1-2 Blues.
2. Density Hangs (~15 min) | 20mm Open-Hand, 4x25s @ BW, 3 min rest.
3. Technique (30 min) | Blues (6A-6B+) on slopers & volumes, RPE <= 6.5.
4. Strength (~10 min) | Pull-Ups 3x5 @ BW.
```

Tap **Save Plan** to update your interactive checklist immediately.

---

## 5. Pushing Updates to GitHub Pages

Whenever you download an updated `index.html`, `manifest.json`, or `icon.png`, place it in your local `I:\climblog-2027\` folder and run:

```powershell
cd I:\climblog-2027
git add .
git commit -m "Update LC-Coach ClimbLog"
git push
```

Wait ~1 minute for GitHub Pages to rebuild, then refresh the app on your iPhone (or append `?v=3` to the URL in Chrome to bypass browser cache).

---

## 6. Troubleshooting

- **Timers aren't beeping on iPhone:** Make sure your iPhone's physical Silent/Ring switch is not muted, and tap a button inside the app first (iOS requires a user tap to unlock Web Audio).
- **Changes aren't showing up after `git push`:** Wait 1–2 minutes for GitHub Actions/Pages to finish deploying, then open `https://luisclement.github.io/climblog-2027/?v=2` to force a fresh fetch.
- **Accidentally logged a wrong boulder/hang:** Tap the red `×` button next to any item in the session list to remove it.