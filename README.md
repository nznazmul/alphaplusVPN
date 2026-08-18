# 🛡️ Alpha Plus VPN

> **Next-Generation, NordVPN-Inspired Mobile VPN for Android & Web — Powered by NordLynx, WireGuard, OpenVPN, and Pritunl Enterprise Zero-Trust Clusters.**

[![Android](https://img.shields.io/badge/Platform-Android%20%7C%20Web%20%7C%20PWA-00E5FF?style=for-the-badge&logo=android&logoColor=black)](https://github.com)
[![React 19](https://img.shields.io/badge/React-19.0-3A86FF?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Capacitor](https://img.shields.io/badge/Capacitor-Android%20APK-11B4D8?style=for-the-badge&logo=capacitor&logoColor=white)](https://capacitorjs.com)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-CSS%20v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)

---

## 📌 Project Overview

**Alpha Plus VPN** is a mobile-first, high-performance Virtual Private Network application designed to match the official **NordVPN** mobile aesthetic and security standards. It combines an ultra-modern dark Nordic interface with deep cryptographic integrations, including **NordLynx (WireGuard)**, **OpenVPN UDP/TCP**, and open-source **[Pritunl Enterprise](https://github.com/pritunl/pritunl)** server profile imports.

Whether running as an installable standalone Android PWA or compiled into a native Android APK via Capacitor, Alpha Plus VPN delivers a fluid, responsive, and secure experience.

---

## 🌟 Key Features

### 1. 🛡️ 1-Tap Quick Connect Dashboard
- **Iconic Glowing Radar Power Button**: Visual state machine with animated radar waves when connecting, emerald/cyan glow when protected, and live connection timer.
- **Smart IP Concealment**: Automatically detects real public IP & ISP when disconnected and swaps to an encrypted virtual IP upon tunnel establishment.
- **Collapsible Network Telemetry**: Smooth HTML5 Canvas waveform plotting continuous download/upload throughput and live millisecond ping.

### 2. 🗺️ Interactive "Where-to-Where" World Map
- **Great-Circle Bezier Arcs**: Renders curved ballistic laser trajectories connecting your physical origin to your target VPN exit node.
- **Flying Encrypted Data Photons**: Animated particle packets traverse along the curve in real time to visualize live packet tunneling.
- **Multi-Hop Double VPN**: Dual-arc routing visualization for multi-hop privacy servers (e.g., US → Switzerland).
- **Live Route HUD**: Displays origin city, exit city, live distance in kilometers, encryption cipher, and an instant **"Center Route"** camera auto-fit button.

### 3. 🌐 Global Server Directory & Pritunl Importer
- **60+ Countries & 150+ Worldwide Nodes**: Searchable by country, city, server ID, or IP address.
- **Specialty Categories**:
  - 🌐 **All Countries** (Americas, Europe, Asia-Pacific, Africa, Middle East)
  - ⚡ **Fastest Locations** (Optimized for ultra-low latency)
  - 🛡️ **Double VPN** (Two-layer multi-hop server routing)
  - 🚀 **P2P Sharing** (High-throughput torrenting & streaming)
  - 🧅 **Onion Over VPN** (Tor network routing integration)
  - 🕵️ **Stealth Obfuscation** (Bypasses Deep Packet Inspection & firewalls)
  - 🏢 **Pritunl Enterprise Clusters** (Import custom `pritunl://` URIs or raw `.ovpn` configuration profiles)

### 4. 🔒 CyberSec Threat Protection & Breach Scanner
- **Ad & Tracker Blocker**: Real-time counters for blocked ads, web trackers, and malicious phishing domains.
- **Dark Web Breach Scanner**: Search email addresses against simulated breach intelligence dumps (Dropbox, Adobe, LinkedIn dumps) with compromised credential reports and remediation advice.

### 5. ⚡ Built-In Speedometer & Diagnostics
- **Speed Test Engine**: Animated dial gauge measuring Ping (ms), Jitter (ms), Download (Mbps), and Upload (Mbps).
- **Speed Test History**: Records previous test results with date and server tags.
- **Live Handshake Terminal**: Real-time console showing WireGuard/OpenVPN/Pritunl cryptographic negotiation events with copy/export tools.

### 6. ⚙️ Privacy Controls & Native Android Frame
- **Multi-Protocol Switcher**: Choose between **NordLynx (WireGuard)**, **OpenVPN (UDP)**, **OpenVPN (TCP)**, and **Stealth Obfuscation**.
- **System Kill Switch**: Always-on internet fail-safe blocking data leaks if the VPN drops.
- **App Split Tunneling**: Whitelist/blacklist Android applications (Banking, Netflix, WhatsApp) to bypass VPN routing.
- **Custom Encrypted DNS**: Switch between NordLynx DNS, Cloudflare (1.1.1.1), AdGuard Ad-Blocking DNS, Google DNS, or custom IP resolvers.
- **Android Notification Shade**: Swipe or tap the top status bar / camera notch to open simulated Android 14 Quick Settings tiles.

---

## 🏗️ Architecture

```mermaid
graph TD
    App[Alpha Plus VPN Core] --> B[1. Quick Connect Dashboard]
    App --> C[2. Interactive World Map]
    App --> D[3. Server Directory & Pritunl Importer]
    App --> E[4. Threat Protection & Dark Web Scanner]
    App --> F[5. Speed Test & Diagnostic Terminal]
    App --> G[6. Settings & Protocol Engine]

    B --> B1[Live Real/Virtual IP Detection]
    B --> B2[NordLynx Power Button]
    B --> B3[Real-time Bandwidth Waveform]

    C --> C1[Ballistic Great-Circle Laser Arc]
    C --> C2[Flying Photon Data Packets]
    C --> C3[Where-To-Where Route HUD]

    D --> D1[60+ Country Nodes with Live Ping]
    D --> D2[Pritunl URI & .ovpn Profile Parser]
    D --> D3[Double VPN, P2P, Onion, Stealth]

    G --> G1[Kill Switch & Split Tunneling]
    G --> G2[Custom DNS & Cipher Selection]
    G --> G3[OpenVPN/WireGuard Handshake Logs]
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0 or higher
- **NPM**: v9.0 or higher

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/your-username/alpha-plus-vpn.git
cd alpha-plus-vpn
npm install
```

### 2. Development Server
Start the local development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📱 Testing on Android Mobile

### Option A: Instant Wi-Fi Preview / PWA (Recommended)
1. Ensure your Android phone and PC are connected to the **same Wi-Fi network**.
2. Open Chrome on your phone and navigate to:
   ```text
   http://<YOUR_PC_LOCAL_IP>:5173
   ```
3. Tap Chrome's menu (`⋮` 3 dots) → Tap **"Add to Home screen"** or **"Install app"**.
4. Launch **Alpha Plus VPN** directly from your home screen in full-screen standalone mobile mode.

### Option B: Build Native Android APK (Android Studio)
```bash
# 1. Build web distribution bundle
npm run build

# 2. Add Android native platform (one-time setup)
npx cap add android

# 3. Sync web assets with Android project
npx cap sync android

# 4. Open in Android Studio to build APK or run via USB debugging
npx cap open android
```

---

## 🛠️ Technology Stack

| Component | Technology |
| :--- | :--- |
| **Framework** | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool** | [Vite 8](https://vitejs.dev/) with `@tailwindcss/vite` |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) (Nordic Dark Cyber Theme) |
| **Mobile Runtime** | [Capacitor 8](https://capacitorjs.com/) (Android Bridge) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Visuals & Charts** | HTML5 Canvas Waveforms, SVG Great-Circle Projections, Canvas Confetti |
| **Server Specs** | [Pritunl Core](https://github.com/pritunl/pritunl) URI & OpenVPN `.ovpn` Parser |

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
