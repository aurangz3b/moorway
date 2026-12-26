# PulseBridge — Seamless two-way sync

A fast, native **macOS (Apple Silicon)** & **Android** continuity suite — transfer files, mirror your phone with Mac speaker audio, control media and volume, sync clipboards, reply to notifications, use your phone as a remote trackpad, and share USB internet without installing Homebrew or CLI tools.

<p align="center">
  <a href="https://github.com/aurangz3b/pulsebridge-releases/releases/latest"><strong>👉 Download Latest Beta (<code>v0.1.0-beta</code>)</strong></a>
</p>

<p align="center">
  <img src="assets/file-browser-transfer.png" alt="PulseBridge Dual-Pane File Browser" width="100%" />
</p>

---

## Screenshots

<table>
  <tr>
    <td align="center" width="55%">
      <img src="assets/screen-mirror-desktop.png" alt="Floating Screen Mirror on macOS" width="100%" /><br/>
      <sub><strong>Floating Screen Mirror</strong></sub>
    </td>
    <td align="center" width="45%">
      <img src="assets/scrcpy-controls.png" alt="Mirroring & Mac Speaker Audio Controls" width="320" /><br/>
      <sub><strong>Mirroring &amp; Mac Speaker Audio Controls</strong></sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="38%">
      <img src="assets/wireless-adb.png" alt="1-Click Wireless ADB Popover" width="290" /><br/>
      <sub><strong>1-Click Wireless ADB</strong></sub>
    </td>
    <td align="center" width="31%">
      <img src="assets/android-companion-1.png" alt="PulseBridge Companion Remote Trackpad" width="240" /><br/>
      <sub><strong>Remote Trackpad &amp; Keyboard</strong></sub>
    </td>
    <td align="center" width="31%">
      <img src="assets/android-companion-2.png" alt="PulseBridge Companion Mac Actions" width="240" /><br/>
      <sub><strong>Mac Actions &amp; Clipboard History</strong></sub>
    </td>
  </tr>
</table>

---

## Highlights

* **Zero External Dependencies:** Ships as a self-contained **16 MB** macOS DMG with bundled `adb` and standalone `scrcpy 5.2` — no Homebrew or Terminal setup required.
* **Dual-Pane File Browser:** Drag and drop between Mac and Android over USB or Wi-Fi ADB with conflict resolution, live progress, and breadcrumbs.
* **Screen Mirroring + Mac Speaker Audio:** Built-in `scrcpy` mirroring with **Playback / Both / Audio-Only** modes, resolution & FPS controls, H.264/H.265 selection, and floating **Always on Top** / **Borderless** window toggles.
* **1-Click Wireless ADB:** Switch from USB to Wi-Fi ADB in one click or pair cable-free via Android 11+ Wireless Debugging.
* **Continuity Companion (USB & Wi-Fi):** Live battery readout, bidirectional clipboard sync (with 25-entry history), Android notifications with inline reply, remote trackpad & keyboard, media/volume controls, Ring Phone/Mac, and Android Share Sheet (`Send to PulseBridge`).
* **USB Internet Tethering:** Built-in dual-protocol HTTP + SOCKS5 proxy (`127.0.0.1:10808`) over USB with live speed readout.
* **Guided Setup:** Built-in 3-step onboarding wizard with live device detection and Menu Bar quick controls.

---

## Requirements

* **Mac:** Apple Silicon (M1 / M2 / M3 / M4) running **macOS 14 Sonoma or later**
* **Phone:** Android 11+ recommended (Android 11+ required for Wireless Debugging and audio forwarding)

---

## Quick Install

### macOS (`PulseBridge.app`)
1. Download **`PulseBridge-0.1.0-beta-macOS-arm64.dmg`** from [Releases](https://github.com/aurangz3b/pulsebridge-releases/releases/latest).
2. Open the DMG and drag **PulseBridge** into **Applications**.
3. **First-launch Gatekeeper note:** Public beta builds are ad-hoc signed (not yet notarized with an Apple Developer ID). If macOS says the app cannot be opened or is damaged, clear the download quarantine flag once in Terminal:
   ```bash
   xattr -cr "/Applications/PulseBridge.app"
   ```
   *(Alternatively, try opening PulseBridge once, then go to **System Settings → Privacy & Security** and click **Open Anyway**.)*
4. Launch **PulseBridge** and follow the built-in 3-step Setup Guide. Allow **Local Network** access when prompted (for Wi-Fi sync and Wireless ADB). Accessibility is optional and is only requested on demand if you use the Remote Trackpad & Keyboard.

### Android (`PulseBridge Companion`)
1. Download and install **`PulseBridge-Companion-0.1.0-beta.apk`** on your phone (enable *Install unknown apps* if prompted).
2. Open **PulseBridge Companion**, enter the 6-digit Pairing PIN shown on your Mac, and optionally enable **Notification Access** for live macOS notifications and inline replies.

---

## Feedback & Bug Reports

Found a bug or have a feature request? Open an issue in the [Issues](https://github.com/aurangz3b/pulsebridge-releases/issues) tab with your macOS version, Android phone model, and whether you were connected over USB or Wi-Fi.
