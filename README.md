# SharpGuide Web Companion

A single-page web app for the [SharpGuide](https://github.com/redrob2/digital-sharpening-guide) knife-sharpening angle stick (M5StickS3 / StickC Plus / Plus2), using the stick's Bluetooth LE companion protocol.

- **Live:** colour tile, angle, target, ±10° gauge, strokes per side, battery
- **Settings:** target angle, tolerance, brightness, buzzer, steady mode, tenths
- **Report:** record a session to get a grade, on/low/high time, average error, wobble, strokes, error histogram, history, and CSV/JSON export
- **Demo:** a simulated stick for trying the page without hardware

## Using it on iPhone

iOS Safari doesn't support Web Bluetooth. Open the GitHub Pages URL in the free **Bluefy – Web BLE Browser** app, tap **Connect to stick** and choose `SharpGuide-XXXX`.

On Android or desktop, Chrome and Edge work directly.

## Hosting

Settings → Pages → Deploy from a branch → `main` / root.
