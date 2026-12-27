# PulseBridge — Seamless two-way sync

A fast, native **macOS (Apple Silicon)** & **Android** continuity suite — transfer files, mirror your phone with Mac speaker audio, control media and volume, sync clipboards, reply to notifications, use your phone as a remote trackpad, and share your phone's internet over USB Proxy without installing Homebrew or CLI tools.

<p align="center">
  <a href="https://github.com/aurangz3b/pulsebridge-releases/releases/latest"><strong>👉 Download Latest Release (<code>v0.2.0</code>)</strong></a>
</p>

## Screenshots
### macOS App & Menu Bar
<p align="center">
  <img src="assets/Screenshot%202026-12-27%20at%2011.26.16.png" alt="PulseBridge Dual-Pane File Browser on macOS" width="100%" />
</p>

---




<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/Screenshot%202026-12-27%20at%2011.17.08.png" alt="PulseBridge macOS view 1" width="100%" />
    </td>
    <td align="center" width="50%">
      <img src="assets/Screenshot%202026-12-27%20at%2011.17.15.png" alt="PulseBridge macOS view 2" width="100%" />
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="assets/Screenshot%202026-12-27%20at%2011.17.20.png" alt="PulseBridge macOS view 3" width="100%" />
    </td>
    <td align="center" width="50%">
      <img src="assets/Screenshot%202026-12-27%20at%2011.17.25.png" alt="PulseBridge macOS view 4" width="100%" />
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="assets/Screenshot%202026-12-27%20at%2011.17.31.png" alt="PulseBridge macOS view 5" width="100%" />
    </td>
    <td align="center" width="50%">
      <img src="assets/Screenshot%202026-12-27%20at%2011.17.37.png" alt="PulseBridge macOS view 6" width="100%" />
    </td>
  </tr>
</table>

<p align="center">
  <img src="assets/Screenshot%202026-12-27%20at%2011.18.04.png" alt="PulseBridge macOS view 7" width="85%" />
</p>

### Android Companion
<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/android-companion-1.png" alt="PulseBridge Companion Remote Trackpad" width="260" /><br/>
      <sub><strong>Remote Trackpad &amp; Keyboard</strong></sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/android-companion-2.png" alt="PulseBridge Companion Mac Actions" width="260" /><br/>
      <sub><strong>Mac Actions &amp; Clipboard History</strong></sub>
    </td>
  </tr>
</table>

---

## Highlights

* **Zero External Dependencies:** Ships as a self-contained macOS app with open-source `adb` (built from `nmeum/android-tools`, Apache-2.0) and standalone `scrcpy` bundled — no Homebrew or Terminal setup required.
* **Dual-Pane File Browser & Apps Tab:** Drag and drop between Mac and Android over USB or Wi-Fi with conflict resolution, live progress, photo backup, and an Apps manager with cached app names, icons, and uninstall confirmation.
* **Screen Mirroring + Mac Speaker Audio:** Built-in `scrcpy` mirroring with **Phone / Mac / Both** audio routing (including standalone Mac audio without a mirror window), resolution & FPS controls, Mini PiP, and **Always on Top** / **Borderless** toggles.
* **1-Click Wireless Handoff:** Switch from USB to Wi-Fi in one click (works on home Wi-Fi and your phone's mobile hotspot) and reconnect cleanly after sleep or network changes.
* **Encrypted Continuity Companion (USB & Wi-Fi):** End-to-end encrypted link with unified connection status, live battery readout, bidirectional clipboard sync (with 25-entry history), Android notifications with inline reply and optional OTP auto-copy, remote trackpad & keyboard (with feedback-loop protection), media/volume controls, Ring Phone/Mac, and Android Share Sheet (`Send to PulseBridge`).
* **USB Proxy (beta):** Built-in SOCKS5 proxy (`127.0.0.1:10808`) tunnelled over USB — no kernel drivers, no admin password, and no Wi-Fi hotspot drain. Includes an in-app **How to connect** guide, live latency readout, direct **Test** button, and one-click copy snippets.
* **Guided Setup & Menu Bar:** Built-in onboarding wizard, pairing QR/PIN kept private behind **Pair phone**, and a unified single-scroll Menu Bar popover.

---

## Requirements

* **Mac:** Apple Silicon (M1 / M2 / M3 / M4) running **macOS 14 Sonoma or later**
* **Phone:** Android 11+ recommended (Android 13+ recommended for `Both` audio mode)

---

## Quick Install

### macOS (`PulseBridge.app`)
1. Download **`PulseBridge-v0.2.0-macOS.zip`** from [Releases](https://github.com/aurangz3b/pulsebridge-releases/releases/latest).
2. Unzip the archive and drag **PulseBridge.app** into **Applications**.
3. **First-launch Gatekeeper note:** Public beta builds are locally signed (not yet Apple-notarized), so macOS Sequoia and Tahoe block the first launch. Double-click `PulseBridge.app`, click **Done**, then go to **System Settings → Privacy & Security → Security → Open Anyway** — or clear the quarantine flag once in Terminal:
   ```bash
   xattr -dr com.apple.quarantine "/Applications/PulseBridge.app"
   ```
4. Launch **PulseBridge** and follow the built-in Setup Guide. Allow **Local Network** access when prompted (for Wi-Fi sync). Accessibility is optional and is only needed for the Remote Trackpad & Keyboard.

### Android (`PulseBridge Companion`)
1. Enable **Developer Options → USB Debugging** on your phone, plug in via USB, and tap **Allow** (*Always allow from this computer*).
2. Download and install **`PulseBridge-Companion-v0.2.0.apk`** on your phone (enable *Install unknown apps* if prompted).
3. Open **PulseBridge Companion**, click **Pair phone** on your Mac, and scan the QR code or enter the 6-digit Pairing PIN.
4. Optionally enable **Notification Access** for live macOS notifications, inline replies, and OTP auto-copy. *(On Android 13+, sideloaded APKs may require **App Info → ⋮ → Allow restricted settings** first.)*

---

## USB Proxy (beta) — Use Your Phone's Internet Over USB

1. Connect your phone via USB and keep Android's built-in **USB Tethering OFF**.
2. Click **USB Proxy** in the PulseBridge menu bar popover and wait for the green **USB Proxy live** status.
3. Click **How to connect** in the popover to copy the proxy settings (`SOCKS5`, host `127.0.0.1`, port `10808`, **Proxy DNS ON**) or one-click launch snippets for Firefox, Chrome/Arc, or Terminal (`ALL_PROXY`).

> **Scope note:** USB Proxy routes apps configured to use the SOCKS5 proxy; it is not a system-wide VPN/interface, so Safari, the App Store, and other system-only apps stay offline when Mac Wi-Fi is off.

---

## Feedback & Bug Reports

Found a bug or have a feature request? Open an issue in the [Issues](https://github.com/aurangz3b/pulsebridge-releases/issues) tab with your macOS version, Android phone model, and whether you were connected over USB or Wi-Fi.
