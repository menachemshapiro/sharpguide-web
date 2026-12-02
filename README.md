# SharpGuide Web Companion

**Live page:** https://menachemshapiro.github.io/sharpguide-web/

A one-page web app to see and control the [SharpGuide](https://github.com/redrob2/digital-sharpening-guide) knife-sharpening angle stick from a phone over Bluetooth, with no app to install from the stick's side. Built for an **M5StickS3** and an **iPhone XR**. It also works with the StickC Plus / Plus2 and on Android or desktop Chrome/Edge.

---

## Quick start (iPhone)

1. The stick must run **firmware 1.2.0 or later**. Bluetooth was added in 1.2.0. The project's online installer still installs **1.1.2**, which has no Bluetooth. Check the stick's startup screen.
2. Install the free **[Bluefy – Web BLE Browser](https://apps.apple.com/app/id1492822055)** from the App Store. Safari and every other iPhone browser block Bluetooth for web pages.
3. In iPhone Settings → Bluefy, make sure **Bluetooth** is allowed.
4. Open the live page in Bluefy, tap **Connect to stick** and choose `SharpGuide-XXXX`.

The stick does **not** appear in iPhone Settings → Bluetooth. That's normal: it only shows up inside Bluefy (or a scanner app such as nRF Connect).

---

## Features

### Live
- Mirrors the stick's screen: the same green / blue / red colour the stick shows (the page never works out its own colour), the live angle, the target and tolerance.
- **▲ Raise spine / ▼ Lower spine / ✓ On angle** hint, and a ±10° gauge.
- Strokes on side A and B, the stick's own on-angle %, the current side, battery (⚡ when charging), and active modes.

### In-use mode (full screen)
- Tap **⛶ In-use mode**: the whole screen becomes the stick's colour, with a large angle, target, hint, side and strokes. Works in portrait and landscape.
- Shows **● REC** if a session is recording. Turns grey with **NOT CONNECTED** if the link drops.
- The screen always stays on in in-use mode.
- Exit with **✕** or a double-tap anywhere.

### Keep screen on
- **Keep screen on while connected** switch on the Live tab (on by default, remembered). The connection drops if the phone locks, so this keeps it alive during a session.
- Uses the Screen Wake Lock API where available, plus a tiny silent looping video (iOS doesn't dim the screen while video plays). It starts when you tap Connect, Demo or In-use mode, and resumes on your next tap after coming back to the page.
- If the screen still goes dark, set iPhone Settings → Display & Brightness → Auto-Lock to Never while sharpening.

### Settings (sent to the stick immediately)
- Target angle: presets 12–28°, slider 5–45°, ±0.5° steps
- Tolerance: Tight ±2°, Normal ±3°, Easy ±5°
- Screen brightness 10–100%
- Buzzer, steady mode (smoothing), tenths of a degree

The stick confirms each change. Zeroing and calibration are still done with the stick's buttons.

**Changed-elsewhere warning:** if the stick reports a settings change this phone didn't make (someone used the stick's buttons, or another phone connected to it), a red banner says what changed and when, and it also shows on the in-use screen. Tap OK to dismiss it.

### Session report
- Tap **Start session**, sharpen, tap **Stop**.
- Report: grade (A–F), % of time on-angle / too low / too high, average error, average distance from target, wobble (standard deviation), furthest high/low, time and strokes per side, an error histogram and a tip.
- History of the last 30 sessions, saved on the phone. Export any session as **CSV** or **JSON**.
- Only time spent in the stick's ACTIVE (sharpening) state counts, so start recording once the colours are showing.

### Log (debugging)
- Records every tap, every Bluetooth step, settings writes and a raw packet every 5 s (or every packet, with the switch on).
- **Copy log** / **Share log** to send it for troubleshooting. Includes the page version, phone and browser.
- A red box at the top of the page shows any error that stops the page from starting.

### Demo
- **Demo** runs a simulated stick, for trying the page without hardware.

### Firmware update (separate page: `update.html`)
- Settings tab → **Update firmware…** opens the update page (the main page disconnects first; pick the stick again on the update page).
- **Pick a .bin** from the phone, **or from GitHub**: `firmware.bin`, or the full USB-installer file `sharpening-guide-<board>-v<version>.bin` (the page sends only the app part, from offset 0x10000).
- **From GitHub:** lists the builds from two places (your stick's board first, newest version first); tap one to download it:
  - **Releases from your firmware repo** ([menachemshapiro/digital-sharpening-guide](https://github.com/menachemshapiro/digital-sharpening-guide), folder `ota/` on branch `sharpguide`). Publishing a release there builds the firmware and puts the files in that folder automatically (see that repo's `RELEASING.md`).
  - **This repo's [`firmware/`](firmware/) folder**, for files you upload by hand (Add file → Upload files).
  
  The download is checked against GitHub's own checksum for the file. You can also paste a link to a `.bin` file page or raw link anywhere on GitHub. (Links to a GitHub *Release* download usually don't work in a web page: GitHub's download server doesn't allow it. That's why releases are also copied into the `ota/` folder.) The page remembers your last choice.
- **Same version:** if the file is the version the stick already runs, the page won't install it unless you turn on **Reinstall the same version anyway** (switches off again when you pick another file). Older versions are allowed, with a warning.
- **Checks before sending:** file size (and that it fits the stick's update area: 3.19 MB on the StickS3, 1.25 MB on the Plus/Plus2); that it's an ESP32 firmware image; the image's own checksum and SHA-256 (catches cut-off or corrupted downloads); the chip (ESP32-S3 for the StickS3, ESP32 for the Plus/Plus2); the `SG-BOARD:` tag matches the stick's board; and the `SG-FW:` version compared with what the stick runs (newer / same / older).
- **Battery:** blocks the update if the stick has 1 bar or less and isn't on USB power. The phone's battery is checked automatically where the browser allows it (it must be above 30% or charging); Bluefy can't read it, so you tick a box to confirm.
- **Button A:** shows a 20-second countdown while the stick asks "UPDATE FIRMWARE?". Press **A** on the stick to go ahead (B or no press = nothing happens).
- Progress bar with KB/s and time left. **Cancel** at any time.
- Any refusal or failure is shown in plain words, always with **whether the stick is still safe to use** and **what to do next**. (The stick writes new firmware to a spare area and only switches after the whole file checks out, so a failed or interrupted update leaves the old firmware running. What it can't protect against: a build that installs fine but then doesn't start. The firmware framework marks a new build as good before SharpGuide's own code runs, so the stick won't go back by itself; restore your last good build over USB, see [RECOVERY.md](RECOVERY.md).)
- **"What to do if an update fails" pop-up:** opens by itself when an update fails or the stick doesn't come back (and from a button any time). Short steps, the **last known good firmware** this phone has seen on the stick (version, board, and the file it came from, if installed from here), and a link to the detailed [recovery guide](RECOVERY.md).
- At the end the stick restarts; the page reconnects automatically (or tap **Reconnect**) and checks two things: the version number, and which of its two memory slots (`app0` / `app1`) the stick now runs from. A successful update always switches slot, so this proves the new file is running even when two builds carry the same version number.
- Screen stays on during the update (same wake lock + silent video as the main page). Leaving the page mid-update asks first.
- Its own **Log** (Copy / Share), with every Bluetooth step. The last attempt's log is kept on the phone, so you can still copy it after a reload.
- **Demo** mode: a pretend stick with A/B buttons on screen, a made-up firmware file, and a choice of what should happen (works, low battery, connection drops, CRC fails, stick doesn't come back).
- Needs firmware **1.2.0 or later** on the stick *and* in the file. Builds up to 1.1.2 have no board tag, so the stick (and the page) won't accept them over Bluetooth.

### Language: English / עברית
- **EN / עב** switch in the top-right corner, next to the version, on both pages. The choice is remembered on the phone; the first time, the page follows the phone's language.
- Hebrew switches the whole layout to right-to-left. Things that must match something outside the page stay in English: button letters **A / B**, what the stick's own screen says (`ACTIVE`, `UPDATE FIRMWARE?`, `UPDATE FAILED`), file names, versions, GitHub / ESP Tool button names and Bluetooth names.
- Numbers, angles, percentages, sliders, the gauge and the histogram stay left-to-right so they read correctly (`20.0° ±3°`, `78%`).
- The **Log** stays in English on purpose, so a copied log can always be read when troubleshooting. CSV / JSON exports and saved history also stay in English.
- **Button diagram** (my own drawing; labels are just A, B and the power symbol, so it works in both languages): Settings → "Where are the stick's buttons?", in the "Press button A" countdown, and in the "What to do if it fails" pop-up.
- The recovery guide is in both languages: [RECOVERY.md](RECOVERY.md) and [RECOVERY.he.md](RECOVERY.he.md).
- How it works: `i18n.js` (the switcher) and `lang-he.js` (the Hebrew text). The English text in the pages is the key, so a new English sentence without a Hebrew entry simply shows in English until it's added.

### Version number
- Shown in the top-right corner, and updated on every change, so you can tell which page is running. If it's old, close the tab in Bluefy and reopen the address.

---

## If a firmware update fails

See **[RECOVERY.md](RECOVERY.md)**: what to check first, and how to put your last good firmware (for example 1.2.0) back over USB from a computer if the stick won't start.

---

## Multiple users

Already supported, no sign-in needed. The page runs entirely on each phone and talks only to the stick it connected to. Settings are stored on each stick; history is stored on each phone. If several sticks are nearby, they all appear in the Connect list with different names (for example `SharpGuide-48E4`).

**Security note:** the stick has no Bluetooth pairing and accepts **several phones at once** (the firmware keeps advertising while connected, up to the Bluetooth library's limit, likely 3). So someone nearby could connect while you're using it and change settings. The page warns you when that happens (see Settings), but can't block it. Firmware updates still need a physical button press on the stick.

---

## How it works

Everything is in `index.html`: plain HTML, CSS and JavaScript, no build step, hosted on GitHub Pages. It uses the Web Bluetooth API and the stick's BLE protocol ([`docs/companion-protocol.md`](https://github.com/redrob2/digital-sharpening-guide/blob/main/docs/companion-protocol.md) in the firmware repo):

| Characteristic | UUID | Used for |
|---|---|---|
| Service | `5347a000-0b1e-4a6c-9d2e-6b6e69666521` | |
| LIVE | `5347a001-…` | 16-byte live state, notified up to every 20 ms |
| SETTINGS | `5347a002-…` | 8-byte settings, read / write / notify |
| INFO | `5347a003-…` | firmware version, board |
| OTA_CTRL | `5347a010-…` | firmware update commands: BEGIN `01`+u32 size, END `03`+u32 CRC-32, ABORT `05`; replies `[cmd, status]` |
| OTA_DATA | `5347a011-…` | firmware data, written in order, 180-byte chunks, write-with-response |

The update page sends 180-byte chunks because Web Bluetooth can't read the link's MTU; 180 fits the usual iPhone MTU of 185 (the protocol allows up to MTU − 3).

Stats in the report are time-weighted from the LIVE stream.

Files: `index.html` (main page), `update.html` (firmware update), `i18n.js` + `lang-he.js` (languages), `RECOVERY.md` / `RECOVERY.he.md` (recovery guide), `firmware/` (builds for the update page).

### Compatibility rules (learned the hard way in Bluefy)
- **Only JavaScript up to ES2017.** Newer syntax such as `??` stops the whole page from running in Bluefy.
- **No global variables.** Bluefy injects its own script into every page; a shared name (such as `UUID`) stops the page loading. All code is wrapped in functions, and the shared pieces live on one object, `window.SharpGuideCore`.

---

## Version history

| Version | Change |
|---|---|
| 0.1 | First page: live view, settings, session report, history, export, demo |
| 0.2 | "Show all Bluetooth devices" fallback, visible connection errors |
| 0.3.0 | Log tab (copy / share, tap and Bluetooth step logging), version label |
| 0.3.1 | Removed newer JavaScript that Bluefy can't run; startup error box |
| 0.3.2 | Removed all global names (clash with Bluefy's injected script). **First version that connects in Bluefy** |
| 0.4.0 | Full-screen in-use mode with screen wake lock |
| 0.5.0 | Keep-screen-on switch (wake lock + silent video fallback for iOS); warning when settings are changed from outside this phone |
| 0.6.0 | Firmware update page (`update.html`, linked from Settings): file checks, board check, battery checks, button-A countdown, progress, plain-words errors with safety advice, reconnect and version check, demo mode |
| 0.6.1 | Update page: install firmware from GitHub (the repo's `firmware/` folder, or any GitHub link); refuses the same version unless you override |
| 0.6.2 | "What to do if an update fails" pop-up with the last known good firmware, and a detailed USB recovery guide (RECOVERY.md) that restores your last good build, not the project's default. Log text no longer mentions Claude |
| 0.7.0 | English / Hebrew (עברית) on both pages: EN / עב switch next to the version, right-to-left layout, English kept for commands, file names and the stick's own screen words; Hebrew recovery guide |
| 0.7.1 | Hebrew says המכשיר ("the device") instead of המקל; button diagram (A, B, power) on both pages; to-do: Hebrew on the stick itself |
| 0.7.2 | Button diagram fixed: power button on the left side level with A; screen reading drawn sideways (landscape) like on the stick |
| 0.7.3 | Button diagram: A drawn as the thin blue bar it really is; B moved down to just above the bottom of the screen; captions and recovery guides say "thin blue button" instead of "big button" |
| 0.8.0 | Fixes from a full review of the update code against the firmware: after an update the page checks the stick's memory slot (not just the version); size check uses the stick's real update area (StickS3 3.19 MB); honest wording about what the stick can and can't recover from by itself; recovery guides fixed (a `firmware.bin` at 0x10000 does *not* restore a stick after a Bluetooth update; use the full file at 0x0) and warn that a USB restore resets the stick's settings. The update page now also lists releases from the firmware repo (`menachemshapiro/digital-sharpening-guide`, folder `ota/`) |

Tested on: iPhone XR, iOS 18.7, Bluefy 3.9.3, M5StickS3 running firmware 1.2.0.

---

## To-do

1. **Firmware changes** (need a new build flashed to the stick)
   - Colour fade: shift gradually from green toward blue or red, degree by degree, on the stick's screen. The phone will copy whatever the stick shows.
   - **Hebrew on the stick itself:** a firmware build whose own screen text is in Hebrew (or switchable English / Hebrew). Needs a Hebrew font in the firmware and right-to-left drawing on the small screen. Once it exists, the web page will show the stick's screen words (ACTIVE, UPDATE FIRMWARE? …) in Hebrew too when the stick reports it's in Hebrew. For now those words stay English on the page so they match the stick.
   - Count bad (off-angle) passes, so the report can say "50 passes: 40 good, 10 bad". The page already reads these counters if the stick sends them (u16 A, u16 B at bytes 16–19 of LIVE).
2. **Firmware update security** (the update page itself is done in v0.6.0; these need firmware changes)
   - **Test the update page on the real stick** with a 1.2.0+ build (only tested in Demo and against the protocol so far).
   - Optional: lock the update page down (it has no extra protection yet, by choice).
   - **Protection the stick already has:** an update only starts after someone presses **button A on the stick** within 20 seconds of the request, so nobody can update it from a distance without physical access. The stick also refuses an update if the battery is low, if the file is for a different board (S3 vs Plus), or if the data arrives corrupted (CRC check).
   - **What it doesn't have:** the stick doesn't check *who made* the firmware, and Bluetooth has no pairing, so anyone nearby can connect and change settings (not firmware).
   - **Safeguards to add (firmware changes):**
     - **Pairing with a code:** the stick shows a 6-digit code on its screen the first time a phone connects; the phone must enter it. After that only paired phones can change settings or start an update. iPhones and Bluefy support this prompt natively.
     - **Signed firmware:** the stick only accepts firmware signed with your private key, so even someone who gets a button press can't install unofficial firmware.
     - **One connection at a time:** stop advertising once a phone is connected, so nobody else can connect mid-session (a one-line change).
     - **"Allow updates" switch** in the stick's own menu, off by default.
     - Optionally, a stick-side switch to block settings changes from phones entirely.
3. **Reconnect automatically** after the phone locks or Bluefy goes to the background.
4. **Stick nicknames**, to tell several sticks apart.
5. Optional: **sign-in and synced history** across devices (needs an online database).
