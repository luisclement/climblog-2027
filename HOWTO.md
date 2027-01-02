# LC-Coach ClimbLog — How-To Guide

## 1. Install on iPhone (Chrome)

1. Open **`https://luisclement.github.io/climblog-2027/`** in **Chrome** on your iPhone.
2. Tap the **Share** icon (square with upward arrow) in Chrome's address bar.
3. Scroll down, tap **Add to Home Screen**, confirm **LC-Coach ClimbLog**, and tap **Add**.
4. Launch the app from your Home Screen icon.

> **iPhone Audio & Sleep Notes:**
>
> * Keep the physical **Silent/Mute switch** on the side of your iPhone **off** so Web Audio timer cues play clearly.
> * All timers use wall-clock timestamps (`Date.now()`) and Screen Wake Lock—if your phone does lock mid-session, unlocking immediately catches up the elapsed/remaining time.

## 2. At-the-Gym Workflow

### Step 1: Load Today's Plan (`Plan` Tab)

1. Tap **Sync Plan** at the top of the **Plan** tab to fetch your upcoming schedule directly from the `Upcoming_Plan` tab in `Climbing_Training_Log_2027` via Google Apps Script (`ClimbLog_Plan_API`).
   * **Offline-ready:** One tap caches all upcoming days (up to 16 days) in `localStorage` and automatically opens to today's local date even with zero signal at the gym.
   * **Day Switcher:** Use **◀ Prev** and **Next ▶** to preview upcoming sessions or shift a weekend session, and tap the date label anytime to jump back to **Today**.
   * **Manual fallback:** You can still pick any 2027 Macrocycle preset from the dropdown or tap **Edit / Paste** for a custom brief, and tap **API** if you ever redeploy a new Apps Script `/exec` URL.
2. Review the **Session Quick-Specs** banner (*Session Focus*, *RPE / Intensity Target*, and *Duration Cap*), the **PIP Guardrails** banner, checkable workout blocks, and the **Fueling, Real Rock Swap & Tomorrow** box at the bottom.
3. Verify the auto-loaded Hang/Boulder/Strength rest intervals in the top bar.
   * *Reset Tip:* If you were testing or demoing the app, **double-tap the `00:00` timer** in the top right to reset overall training time to `00:00`.

### Step 2: Warm-Up (`Warm-Up` Tab)

1. Tap **Start Warm-Up Timer**—this automatically starts the top overall session timer too.
2. Tap through the 8-item **Warm-Up Checklist** as you go (checking *H-Tape Left Middle & Ring PIPs* syncs with the top H-Tape pill).
3. Tap **Mark Complete** when finished.

### Step 3: Boulders, Circuits & Comp Blocks (`Boulders` Tab)

1. Adjust your **Boulder** rest duration in the top bar (`+1 min`, `+30s`, `Clear`) or use the **one-tap rest pills** inside the Boulder Rest Timer card (`2:30 Base`, `4:00 Comp/EMOM`, `4:30 Project/Limit`, `5:00 ARC`)—especially useful when transitioning from Fun Project rest to Base Volume rest mid-session.
2. Select circuit color (**Green / Blue / Red / Black**), Font grade, Status (*Flash / Sent / Zone Only / DNF*), tries, and hold/style, then tap **+ Log Boulder**.
   * Logging a boulder automatically starts the **Boulder Rest Timer** right below the form.
3. For **ARC**, **EMOM**, **4×4**, **30-Move Circuits**, **4m ON / 4m OFF**, or **Comp Simulations**, use the **Log Circuit / ARC / Comp Block** card.
   * *Logging Tip:* During continuous ARC (`2×15 min`) or endurance circuits, **do not** log individual boulders—just log the circuit block once so you stay on the wall without breaking aerobic flow. Log individual boulders only for discrete boulder work (Technique Blues, Fun Project Window, Limit Bouldering, or Comp Sims).

### Step 4: Fingerboard Hangs (`Hangs` Tab)

1. Pick your **Hang Protocol** (*Density Hang*, *Max Hang 10s*, *Maintenance Hang*, or *Warm-Up / Activation*), edge size, grip type, and load.
2. Verify your **Hang** rest duration in the top bar (default `03:00`).
3. Tap **Start Hang Timer**:
   * **Click** = confirmed, 3-second lead-in starts.
   * **Rising 2-note chime** = `HANG NOW!` (pull on).
   * **Dying Pac-Man warble** = `SET COMPLETE!` (drop off; set auto-logs and the same large display automatically counts down your rest).
4. Tap **Stop Timer** anytime to cancel a hang or rest countdown, or tap **Start Hang Timer** during rest to skip straight into the next set.

### Step 5: Strength, Core & Off-Wall (`Strength` Tab)

1. Use the **Strength Rest Timer** card at the top of the page (matching the Hangs display) to time rest between sets:
   * Tap a quick preset (`1:30 Core/Bands`, `2:00 Pulls`, `3:00 Heavy Pulls`) or adjust the **Strength** rest setting in the top bar (`+1 min`, `+30s`, `Clear`).
   * Tap **Start Rest Timer** manually after a checklist set, or tap **+ Log Detailed Set** to auto-start the countdown. Tap **Stop Timer** anytime to cancel.
2. Tap checkboxes under **Pulling & Scapulae**, **Core**, **Antagonist & Finger Prehab**, or **Off-Wall Active Recovery** for quick logging.
3. Use **Log Weighted / Custom Set** whenever you want to record exact weights or rep schemes (selecting an exercise auto-fills standard sets/loads).

### Step 6: Finish & Sync (`Finish` Tab)

1. Enter **Session RPE (1–10)**, **Left PIP Pain (0–10)**, **Venue**, and **Notes**.
2. Tap **Copy Coach Report (Paste to Gemini)** and paste it into your Gemini Climbing Coach chat to update `Climbing_Training_Log_2027`.
3. Optionally tap **Download CSV** for Google Drive backup.
4. Before your next session, tap **Reset / New Session**.

## 3. Updating & Pushing Changes via Git

Save updated files (`index.html`, `Code.gs`, `README.md`, `HOWTO.md`, `.gitignore`, `manifest.json`) into `I:\2_climblog-2027\` and run in PowerShell:

```powershell
cd I:\2_climblog-2027
git status
git add index.html Code.gs manifest.json README.md HOWTO.md .gitignore
git commit -m "Add live Google Sheet daily plan sync and Apps Script backup"
git push
```

Wait ~1 minute for GitHub Pages to rebuild, then close and reopen **LC-Coach ClimbLog** on your iPhone.