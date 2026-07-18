# DeAIf Frontend (React + Vite + Tailwind CSS)

This is the web client for DeAIf. No feature logic is implemented yet —
this is Phase 0 scaffolding only.

## Folder Purpose Guide

| Folder | Purpose |
|---|---|
| `src/components/` | Small, reusable UI pieces (e.g. WebcamView, TranscriptPanel, ConfidenceBar) |
| `src/pages/` | Full route-level pages (e.g. Home, Translate, History, About) |
| `src/hooks/` | Custom React hooks (e.g. useWebcam, useWebSocket, useMediaPipe) |
| `src/services/` | API/WebSocket client wrappers — all network calls go through here |
| `src/context/` | Global state shared across the app (e.g. auth status, user settings) |
| `src/utils/` | Small helper functions (formatting, constants, etc.) |
| `src/styles/` | Global styles and Tailwind entry point |

## Running locally

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

## Building for production

```bash
npm run build
npm run preview   # preview the production build locally
```
