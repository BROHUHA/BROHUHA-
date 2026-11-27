---
title: ZNODE MUSIC
---

## Liquid Glass Music Streaming Client

**Znode Music (ZN)** is a modern music streaming web application inspired by Apple Music liquid glass design, engineered by **Abin Binoy**. Built with **React 18**, **TypeScript**, **Zustand**, and the **Web Audio API**, it delivers studio quality playback, live synced lyrics, and shared listening rooms.

---

### Core Capabilities & Engineering Modules

- **Dual Engine Audio Streaming**: Seamless integration with the YouTube Music catalog via InnerTube API alongside automatic audio matching with JioSaavn up to **320kbps AAC/M4A**.
- **Liquid Glass Interface**: Frosted glass controls featuring backdrop blur, light refraction borders, ambient inverted artwork reflection, and smooth swipe gestures.
- **10 Band Equalizer & 2D Tone Pad**: Precision Web Audio API shaping with presets (Bass Boost, Vocal, Acoustic, Club) and live decibel tuning.
- **Live Synchronized Lyrics**: Word and line synced lyrics powered by LRCLIB and Musixmatch with tap to seek navigation and instrumental intro indicators.
- **Listen Together (Party Mode)**: Synchronized playback rooms across multiple devices with clock drift compensation, room codes, and shareable links.
- **Gapless Playback & Offline Downloads**: Drag to reorder queue management, automatic related track recommendations, and direct track downloads.

---

### System Architecture & Technical Specifications

- **Frontend Framework**: Built on **React 18** and **TypeScript 5.6** with **Vite 5** for fast bundling and strict type safety.
- **State Management**: Powered by **Zustand 5** with persistent local storage for queues, equalizer profiles, and playback preferences.
- **Audio & DSP Core**: Driven by the native **Web Audio API**, **HTML5 Audio**, and **HLS.js** for adaptive streaming and biquad filtering.
- **Dynamic Color Extraction**: Uses **ColorThief** and **Fast Average Color** to extract dominant album art palettes for reactive ambient backgrounds.
- **Serverless Proxy Layer**: Configured with **Vercel Serverless Functions** (`/api/innertube`, `/api/jiosaavn`, `/api/avatar`, `/api/download`) handling CORS, audio streaming, and OAuth device flows.

---

### Key Capabilities & Benchmarks

| Capability | Specification |
| :--- | :--- |
| **Streaming Quality** | Up to 320kbps AAC / M4A |
| **Audio Processing** | 10 Band Web Audio Equalizer & 2D Tone Pad |
| **Lyrics Engine** | Word & Line Synced (LRCLIB & Musixmatch) |
| **Social Playback** | Live Listen Together Rooms |
| **UI Architecture** | Liquid Glass Design & Swipe Gestures |
| **Deployment** | [znmusic.vercel.app](https://znmusic.vercel.app) |

---

### Live Deployment & Repository

- **Official Web App**: [znmusic.vercel.app](https://znmusic.vercel.app)
- **GitHub Repository**: [github.com/BROHUHA/Znode](https://github.com/BROHUHA/Znode)
- **Author**: Abin Binoy
