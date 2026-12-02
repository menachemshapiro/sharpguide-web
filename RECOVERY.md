# If a firmware update fails

[עברית](RECOVERY.he.md)

**Short version: your stick almost certainly still works.** A Bluetooth update writes the new firmware to a *spare* area of the stick's memory. The stick only switches to it after the whole file has arrived and passed its checks. If anything goes wrong before that (connection drops, phone locks, data corrupted, you cancel), the old firmware is untouched and keeps running.

Work down this list and stop as soon as the stick is back.

---

## 1. Wait 15 seconds

After a failed update the stick shows **UPDATE FAILED · Old firmware kept** and restarts by itself. After a successful update it restarts into the new firmware. Either way, give it about 15 seconds.

## 2. Screen dark? Press the power button

The **power button** is on the **left side** of the stick.

- **StickS3:** press it once to turn the stick on. With SharpGuide running, one press turns it off and one press turns it on. (The stick's own factory behaviour is different: one press = on / restart, two quick presses = off. That only applies when SharpGuide isn't running, for example after a failed USB install.)
- **StickC Plus / Plus2:** press it once to wake the stick.

Still dark? The battery may be empty. Plug the stick into USB power, wait 15 minutes, then press the power button again.

## 3. Reconnect and check the version

Open the SharpGuide page in Bluefy and tap **Connect to stick**. The firmware version shows under the Connect button (for example `Firmware 1.2.0 · board S3`).

- **Old version:** the update didn't take, and the stick is fine. Try the update again (see the tips below).
- **New version:** the update worked.

**Tips if it keeps failing:**

| What the page said | What to do |
|---|---|
| The stick said no / nobody pressed A | Press **button A** (the thin blue button on the front, below the screen) when the stick shows **UPDATE FIRMWARE?**. You have 20 seconds. |
| Battery too low | Plug the stick into USB power. |
| Connection dropped | Keep the phone right next to the stick and keep the page on screen. Don't lock the phone or switch apps. |
| Wrong board / wrong chip | Use the build for your board (S3, Plus or Plus2). |
| Data didn't arrive intact (CRC) | Try again. If it happens twice, download the file again. |

## 4. Still not working? Put your last good firmware back over USB

The goal is to restore the **last version that worked** (for example 1.2.0), not the project's default firmware. The update page remembers your last known good version and shows it in its "If the update fails" box.

**Keep a copy of every build you install.** The easiest place is this repo's [`firmware/`](firmware/) folder: the update page installs from there, and you can download the same file to a computer to restore it over USB.

You need a **computer** (Windows, Mac, Linux or ChromeOS) with **desktop Chrome or Edge**, and a **USB-C data cable** (some cables only charge; if the computer doesn't see the stick, try another cable). Phones and Safari can't do this.

**A failed or interrupted USB install can always be tried again.** The chip's built-in loader lives in read-only memory that no install can overwrite, so start over from step 1 below.

### Option A — Restore your last good build with ESP Tool (recommended)

This uses Espressif's own web flasher, **ESP Tool**.

1. Get the **full USB-installer file** of your last good version: `sharpening-guide-<board>-v<version>.bin` (for example `sharpening-guide-s3-v1.2.0.bin`). If it's in the [`firmware/`](firmware/) folder, open it on github.com on the computer and tap **Download raw file**. Builds released from your firmware repo are on its [Releases page](https://github.com/menachemshapiro/digital-sharpening-guide/releases): open the version and download the `.bin` for your board.
2. Open **https://espressif.github.io/esptool-js/** in Chrome or Edge.
3. Plug the stick into the computer.
4. Under **Program**, click **Connect** and pick the stick's serial port.
5. In the file table, set **Flash Address** to `0x0` and choose your `.bin` file.
6. Click **Program** and wait until it finishes.
7. Unplug the stick and press its power button. The startup screen shows the version. Check it in Bluefy too.

**Note:** a full-file install also clears what the stick has saved: its settings (target angle, tolerance, buzzer, steady, tenths, brightness), its sensor calibration and its own session history. The stick starts with default settings; set them again (the history kept on your phone is not affected).

*Only have `firmware.bin` for that version?* That isn't enough on its own. After a Bluetooth update the stick starts from its *second* memory slot, so writing `firmware.bin` to the first slot (`0x10000`) changes nothing: the stick keeps starting the same firmware as before. The full file fixes this, because it also resets which slot the stick starts from. Get the full file (every release of your firmware repo has one), or use Option B, which does the same.

**If ESP Tool can't connect:** try another cable or USB port, and close any other page or app using the stick. If it still can't, the stick may need to be put into download mode by hand; how to do that depends on the model, so check M5Stack's documentation for your stick.

### Option B — Build and install from source (PlatformIO)

If you build your own firmware, check out the version that worked and upload it:

```bash
git checkout <tag-or-commit-that-worked>
pio run -e m5stick-s3 -t upload        # StickS3
pio run -e m5stick-c-plus2 -t upload   # StickC Plus2
pio run -e m5stick-c-plus -t upload    # StickC Plus
```

Full instructions are in the [firmware README](https://github.com/miamimoe/digital-sharpening-guide#flashing-the-firmware).

### Last resort — the project's online installer

Use this only if you have no good build file at all. It brings the stick back to life with the project's **published** version, which is currently **1.1.2, with no Bluetooth**. Afterwards, do Option A or B to get back to 1.2.0+.

1. On the computer, open **https://miamimoe.github.io/digital-sharpening-guide/** in Chrome, Edge or Opera.
2. Plug the stick in, select your board and click **⚡ Flash it now**.
3. Pick the stick's serial port and click **Install**. If the stick isn't listed, install the [CP210x USB driver](https://www.silabs.com/developer-tools/usb-to-uart-bridge-vcp-drivers) and plug it in again.

---

## Getting help

On the update page, tap **Copy log** and paste the log where you're asking for help. If the page was reloaded, use **Copy log from the previous update attempt**: the page keeps the last attempt's log on the phone.
