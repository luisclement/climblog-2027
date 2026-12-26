# LC-Coach ClimbLog

**LC-Coach ClimbLog** is a lightweight, mobile-first, dark-mode climbing and bouldering session logger built for the 2027 training season. Designed to run cleanly as a standalone web app on **iPhone (Chrome & Safari)** via GitHub Pages, it tracks warm-ups, boulders, density hangs, strength/core work, rest intervals, and finger-health guardrails—then generates a structured **Coach Report** or **CSV** to feed back into your training log and macrocycle plan.

- **Live App:** `https://luisclement.github.io/climblog-2027/`
- **Repository:** `https://github.com/luisclement/climblog-2027`

---

## Key Features

### 1. Sticky Session Header & Built-In Rest Timer
- **Live Session Clock:** Tracks total session duration with Start/Pause/Resume controls.
- **Safety & Readiness Pills:** One-tap toggles for **H-Tape Left PIPs** (injury-prevention reminder), session timer, and warm-up status.
- **Rest Timer:** Quick presets (`1:30`, `2:00`, `3:00`), `+15s` adjustment, and synthesized Web Audio API completion alerts. Auto-triggers after logging a boulder (`2:00`) or completing a hang (`3:00`).

### 2. Five-Tab Mobile Workflow
Designed with a raised bottom navigation bar and solid black safe-area margin to clear the iPhone home indicator comfortably:
1. **Plan:** Displays today's session brief with tappable step-by-step checkboxes, pinned PIP guardrails, Phase 1 session presets (*Density Hangs & Technique*, *ARC + Antagonist & Core*, *Fun Project Window + Volume*, *Weekend Real Rock Swap*), and an **Edit / Paste** custom plan editor.
2. **Boulders:** Includes a dedicated **Warm-Up** timer & checklist (Mobility, Extensors 2×15, Easy Greens) and a fast boulder logger supporting **Vertical'Art circuits** (`Green 5A–5C`, `Blue 6A–6B+`, `Red 6C–7A`, `Black 7A+–7C`), Font grades (`5A–7C`), status (`Flash`, `Sent`, `DNF`), try counter, and hold/style tags (with caution markers on crimps).
3. **Hangs:** Configurable fingerboard logger for edge size (`18–30 mm`), grip type (`Open-Hand / 3FD`, `4-Finger Open`, `Half-Crimp`), and load mode (`Bodyweight`, `Feet Assisted -kg`, `Added Weight +kg`). Includes a built-in **Hang Timer** with a 3-second audio lead-in, automatic set logging, and automatic rest start.
4. **Strength:** Quick logging for Pull-Ups, Front-Lever Tuck Holds, Hollow-Body Holds, Scap Pull-Ups, Band Pull-Aparts/Extensors, and Push-Ups.
5. **Finish:** Post-session check-in for **Session RPE (1–10)**, **Left PIP Pain (0–10)**, venue (`Indoor`/`Outdoor`), and notes. Features one-tap **Copy Coach Report** (formatted for pasting straight into your AI coaching thread) and **Download CSV** (for Google Drive backups).

---

## Architecture & Privacy

- **Zero External Dependencies:** The entire app lives in a single self-contained `index.html` file (inline CSS + vanilla JavaScript + Web Audio API). No frameworks, no build step, and no external CDN calls.
- **100% Private Local Storage:** All session data is stored locally on your device in browser `localStorage` (`lc_coach_climblog_state_v2`). No personal training data is stored in this public repository or sent to any external server.
- **PWA-Ready:** Configured with `manifest.json`, `viewport-fit=cover`, and `apple-touch-icon` (`icon.png`) for full-screen standalone launch from the iPhone Home Screen.

---

## Repository Structure

```text
climblog-2027/
├── index.html      # Complete single-file web application (HTML, CSS, JS)
├── manifest.json   # Web App Manifest for iPhone Home Screen standalone mode
├── icon.png        # Custom LC-Coach ClimbLog app icon (180x180 / 512x512)
├── README.md       # Project overview and architecture
└── HOWTO.md        # Step-by-step installation, gym usage, and update guide
```

---

## Quick Local & Deployment Reference

Any push to the `main` branch automatically deploys to GitHub Pages within ~1 minute:

```powershell
git add .
git commit -m "Describe your update"
git push
```

See [`HOWTO.md`](./HOWTO.md) for full iPhone installation, gym workflow, and troubleshooting instructions.