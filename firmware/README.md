# Firmware files for the update page

Put SharpGuide firmware builds (`.bin`) in this folder. The update page (Settings → **Update firmware…** → **From GitHub**) lists every `.bin` here and can download and install it over Bluetooth.

**To add one on GitHub:** open this folder on github.com → **Add file → Upload files** → drop the `.bin` → **Commit changes**. It shows up on the update page straight away (tap **Refresh**).

- Use a **1.2.0 or later** build. Older builds can't be installed over Bluetooth.
- Either file works: `firmware.bin` from the build, or the full USB-installer file `sharpening-guide-<board>-v<version>.bin`.
- Put the board and version in the name, e.g. `sharpening-guide-s3-v1.2.1.bin`. The page puts your stick's board first and sorts by the version in the name. (The page still checks the board and version *inside* the file before sending, whatever the name says.)
- This repo is public, so anyone can download these files.
