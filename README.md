# LC-Coach ClimbLog

A mobile-first, dark-mode climbing and bouldering session logger built for iPhone (Chrome/Safari) and hosted via GitHub Pages. Designed for the 2027 competition macrocycle with zero backend servers, 100% local privacy (`localStorage`), built-in hang/rest timers with synthesized Web Audio cues, and one-tap Coach Report & CSV export.

## Features

- **Today's Plan Tab:** Interactive step-by-step daily checklist with Phase 1 Base presets (*Density Hangs & Technique*, *ARC + Antagonist & Core*, *Fun Project Window + Volume*, *Weekend Real Rock Swap*), pinned left PIP joint guardrails, and an **Edit / Paste** custom plan editor.
- **Sticky Top Bar & Session Timer:**
  - **Overall Session Timer (`00:00`):** Manual start/pause via **Start Session** (never auto-starts accidentally). **Double-tap** the `00:00` clock pill at any time to reset training time back to `00:00`.
  - **H-Tape Left PIPs Toggle:** Visual reminder pill (`OFF` / `ON`) logged in every session report.
  - **Cumulative Rest Timer:** Tap **`+1 min`** and **`+30s`** to stack your exact rest duration (e.g., 2× `+1 min` + 1× `+30s` = `02:30`), then tap the green **Start** button (which switches to a red **Stop** button while running).
- **Warm-Up & Boulder Logger:** Dedicated warm-up timer + quick check-off pills (*Mobility*, *Extensors 2×15*, *Easy Greens*), color-coded gym circuits (*Green 5A–5C*, *Blue 6A–6B+*, *Red 6C–7A*, *Black 7A+–7C*), Font grades, Flash/Sent/DNF status, tries counter, and hold/style tags (with a PIP caution flag on Half-Crimp/Edge).
- **Fingerboard / Density Hangs:** Edge size (`18–30 mm`), grip type (*Open-Hand / 3FD*, *4-Finger Open*, *Half-Crimp*), load mode (*BW*, *Feet Assisted*, *Added Weight*), target duration, and auto-rest.
  - **3 Distinct Web Audio Cues (iOS-safe):**
    1. **Tap Start:** Crisp mechanical click.
    2. **Exercise Starts (`HANG NOW!`):** Bright rising two-note chime after the 3-second lead-in.
    3. **Exercise Over (`SET COMPLETE!`):** Retro "dying Pac-Man" descending warble.
- **Strength & Core:** Quick logging for Pull-Ups, Front-Lever Tuck Holds, Hollow-Body Holds, Scap Pull-Ups, Bands, and Push-Ups.
- **Finish & Export:** Post-session RPE (1–10), Left PIP Pain (0–10), and notes check-in, with **Copy Coach Report** (formatted to paste straight into Gemini to update `Climbing_Training_Log_2027`) and **Download CSV** for Google Drive backup.
- **iPhone PWA Polish:** Safe-area top padding for the status bar/Dynamic Island, raised bottom navigation bar with a solid black bottom margin, and a custom Home Screen app icon (`icon.png`).

## Repository Structure

```text
climblog-2027/
├── index.html      # Complete self-contained web app (HTML, CSS, JS, Web Audio)
├── manifest.json   # PWA manifest for standalone iOS Home Screen launch
├── icon.png        # Custom LC-Coach ClimbLog app icon (180x180 & 512x512)
├── README.md       # Project overview and architecture
└── HOWTO.md        # iPhone installation, gym workflow, and Git update guide
```

## Privacy & Data Architecture

- **Zero backend / zero tracking:** GitHub Pages only serves the static app files.
- **Local-only logs:** All active session data is stored strictly in your iPhone's browser `localStorage` (`lc_coach_climblog_state_v2`).
- **Master log:** Permanent history lives in your private Google Drive (`Climbing_Training_Log_2027`). Never commit exported `.csv` files into this repository.
