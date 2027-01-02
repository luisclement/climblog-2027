# LC-Coach ClimbLog

A mobile-first, dark-mode climbing and bouldering session logger built for iPhone (Chrome/Safari) and hosted via GitHub Pages. Designed for the full **2027 competition macrocycle** with zero backend servers, 100% local privacy (`localStorage`), wall-clock timestamp timers with Screen Wake Lock, synthesized Web Audio cues, and one-tap Coach Report & CSV export.

## Features

- **Live Google Sheet Daily Coach Sync (`Plan` Tab):**
  - One-tap **Sync Plan** fetches `?all=1` from the `ClimbLog_Plan_API` Google Apps Script bound to `Climbing_Training_Log_2027` (`Upcoming_Plan` tab) and caches all upcoming days locally in `localStorage` (`lc_coach_plan_cache_v1`) for full offline gym use.
  - Automatically loads today's local-date session on launch, populates checkable warm-up & main workout blocks, highlights **Stage A/B PIP Guardrails**, shows **Fueling / Real Rock Swap** and **Tomorrow Preview**, and sets session focus, venue, and Hang/Boulder/Strength rest intervals automatically.
  - Includes a **◀ Prev / Today / Next ▶** day switcher for browsing cached days and an inline **API** button to update the `/exec` URL directly on iPhone without editing code.
- **Full 2027 Macrocycle Plan (`Plan` Tab):**
  - Presets covering **Phase 0 (Reset)**, **Phase 1 (Base: Mon ARC, Wed Density Hangs & Technique, Sat Fun Project Window + Base Volume)**, **Phase 2 (Max Strength: Limit Bouldering, 10s Max Hangs)**, **Phase 3 (Power: EMOMs, 4×4s, Finger Maintenance)**, **Phase 4 (Summer Hybrid: 30-Move Circuits, Strength Maintenance)**, **Phase 5 (Pre-Comp Peak: +14–16 kg Hangs, 7B/7B+ Limit, 4m ON/4m OFF)**, **Phase 6 (8-Boulder/Scramble Comp Sim & Taper)**, plus **Real Rock Weekend Swap**, **Active Recovery / Off-Wall Touchpoint**, **Deload (~50% Volume)**, and **Edit / Paste** custom plans.
  - **Session Quick-Specs Banner:** Displays a 3-box summary for every preset showing **Target Boulders / Volume**, **Rest Between**, and **Pace & Cap**.
  - Selecting a preset automatically updates the phase-specific PIP guardrail banner (Stage A, Stage B, Taper, Active-Cadence), default venue, and Hang/Boulder rest settings.
- **Sticky Top Bar & Reliable iOS Timers:**
  - **Overall Session Timer (`00:00`):** Starts manually via **Start Session** or automatically when starting the Warm-Up timer. **Double-tap** the `00:00` pill to reset back to `00:00`.
  - **Wall-Clock Catch-Up & Wake Lock:** All timers calculate elapsed/remaining time from `Date.now()` timestamps on `visibilitychange` and request Screen Wake Lock while running, so locking your iPhone never freezes your session or rest counts.
  - **Independent Hang, Boulder & Strength Rest Settings:** Toggle **Hang** (default `03:00`), **Boulder** (default `02:30`), or **Strength** (default `02:00`) in the top bar and tap **`+1 min`**, **`+30s`**, or **`Clear`** to configure each interval separately. Switching between the **Hangs**, **Boulders**, and **Strength** tabs automatically selects the matching target.
  - **H-Tape Left PIPs Toggle:** Synced with the Warm-Up checklist and recorded in every session report.
- **Dedicated Warm-Up (`Warm-Up` Tab):**
  - Warm-Up timer (auto-starts the overall session clock) + **Mark Complete** toggle.
  - 8-item tappable checklist (*H-Tape Left PIPs*, *Mobility*, *Band Pull-Aparts & Ext. Rotations*, *Band Y-T-Ws / Scapular Activation*, *Finger Extensor Bands*, *Progressive Warm-Up Hangs*, *Easy Greens 5A–5C*, *Warm-Up Blues 6A–6B*).
- **Boulders, Circuits & Comp Blocks (`Boulders` Tab):**
  - Color-coded gym circuits (*Green 5A–5C*, *Blue 6A–6B+*, *Red 6C–7A*, *Black 7A+–7C*), Font grades, status (*Flash*, *Sent*, *Zone Only*, *DNF*), tries counter, and hold/style tags (*Open-Hand/Sloper*, *Volumes/Slab*, *Pinches/Jugs*, *Compression/Roof*, *Dynamic/Dyno/Coord*, *Rounded Half-Crimp*, *Sharp Crimp/Pocket*).
  - Dedicated **Boulder Rest Timer** that auto-starts when logging a boulder, plus **One-Tap Rest Switcher** pills (`2:30 Base`, `4:00 Comp/EMOM`, `4:30 Project/Limit`, `5:00 ARC`) for fast mid-session rest changes.
  - **Log Circuit / ARC / Comp Block** card for *ARC Continuous*, *EMOM Boulders*, *4×4 Circuits*, *30-Move Circuits*, *Comp Rounds (4m ON / 4m OFF)*, and *Comp Simulations*.
- **Fingerboard Hangs (`Hangs` Tab):**
  - Protocol selector (*Density Hang 25–30s*, *Max Hang 10s*, *Maintenance Hang 3×10s*, *Warm-Up / Activation*) that auto-sets duration, alongside edge size (`18–30 mm`), grip type, and load mode (*BW*, *Feet Assisted*, *Added Weight*).
  - Single large display handles the 3s countdown, hang countdown, and automatic rest countdown (using the top-bar Hang rest setting), with a **Stop Timer** button to cancel at any time.
  - **3 Distinct Web Audio Cues (iOS-safe):**
    1. **Tap Start:** Crisp mechanical click.
    2. **Exercise Starts (`HANG NOW!`):** Bright rising two-note chime.
    3. **Exercise Over (`SET COMPLETE!`):** Retro "dying Pac-Man" descending warble.
- **Strength, Core & Off-Wall (`Strength` Tab):**
  - Dedicated **Strength Rest Timer** card matching the Hangs display, with **Start Rest Timer**, **Stop Timer**, one-tap duration presets (`1:30 Core/Bands`, `2:00 Pulls`, `3:00 Heavy Pulls`), and automatic start when logging a detailed set.
  - Grouped one-tap checklists for *Pulling & Scapulae*, *Core*, *Antagonist & Finger Prehab*, and *Off-Wall Active Recovery*, plus a detailed set logger with auto-filled defaults for 15 exercises.
- **Finish & Export (`Finish` Tab):**
  - Post-session RPE (1–10), Left PIP Pain (0–10), venue (*Indoor*, *Outdoor*, *Off-Wall*), and notes check-in.
  - **Copy Coach Report** (includes plan, warm-up checks, circuits, boulders, hangs, strength checks, and detailed sets) and **Download CSV** for Google Drive backup.

## Repository Structure

```text
climblog-2027/
├── index.html      # Self-contained PWA (HTML, CSS, JS, Web Audio, Wake Lock, Sheet Sync)
├── Code.gs         # Backup of ClimbLog_Plan_API Google Apps Script (reads Upcoming_Plan)
├── manifest.json   # PWA manifest for standalone iOS Home Screen launch
├── icon.png        # Custom LC-Coach ClimbLog app icon (180x180 & 512x512)
├── .gitignore      # Prevents accidentally committing exported *.csv logs
├── README.md       # Project overview and architecture
└── HOWTO.md        # iPhone installation, gym workflow, and Git update guide
```

## Privacy & Data Architecture

- **Zero backend / zero tracking:** GitHub Pages only serves the static app files.
- **Local-only logs:** Active session data (`lc_coach_climblog_state_v2`) and cached upcoming plans (`lc_coach_plan_cache_v1`) stay strictly in your iPhone's `localStorage`.
- **Master log & live plan feed:** Permanent history and the `Upcoming_Plan` daily schedule live in your private Google Drive (`Climbing_Training_Log_2027`), read via your private Google Apps Script Web App (`ClimbLog_Plan_API`). Exported `.csv` files are ignored by `.gitignore` so they are never pushed to GitHub.