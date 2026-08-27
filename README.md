# Roomtone

Roomtone is a private AI interior design studio: upload a room photo, choose a design direction, and get three practical redesign concepts to help you decorate and renovate your space.

## Quick Start (No API Keys Required)

```bash
npm install
npm run dev
```

Open two terminals:

**Terminal 1** - Frontend (runs at `http://localhost:5173`):
```bash
npm run dev
```

**Terminal 2** - API server:
```bash
npm run api
```

The app works immediately in **demo mode** (shows your uploaded image). To get real AI-powered redesigns, pick one of the free options below.

## Enable Real Room Redesigns (Free Options)

### Option 1: HuggingFace (Recommended - No Setup)
✅ Free  
✅ 30,000 requests/month  
✅ No installation needed  

1. Sign up for free at [huggingface.co](https://huggingface.co)
2. Create an API token at [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
3. Set environment variable:

```powershell
# Windows PowerShell
$env:AI_PROVIDER="huggingface"
$env:HUGGINGFACE_API_KEY="hf_YourTokenHere"
npm run api
```

```bash
# Mac/Linux
export AI_PROVIDER="huggingface"
export HUGGINGFACE_API_KEY="hf_YourTokenHere"
npm run api
```

### Option 2: Ollama (Offline - Best Privacy)
✅ Completely free  
✅ Runs locally (no cloud)  
✅ Unlimited requests  
⚠️ Requires 8GB+ RAM and setup

1. Download [ollama.ai](https://ollama.ai) and install
2. Open a terminal and run:
   ```bash
   ollama serve
   ```
3. In another terminal, download the model (one-time):
   ```bash
   ollama pull llava
   ```
4. Set environment variable and start API:

```powershell
# Windows PowerShell
$env:AI_PROVIDER="ollama"
npm run api
```

```bash
# Mac/Linux
export AI_PROVIDER="ollama"
npm run api
```

### Option 3: Google Gemini (Paid - But Powerful)
✅ Highest quality  
✅ Fastest processing  
❌ Requires API key + billing

1. Get API key from [ai.google.dev](https://ai.google.dev)
2. Set environment variable:

```powershell
$env:AI_PROVIDER="gemini"
$env:GEMINI_API_KEY="your-key-here"
npm run api
```

## How It Works

### The Design Flow
1. **Upload** your room photo (JPG/PNG, max 10MB)
2. **Choose a style** - Warm Modern, Scandinavian, Japandi, Home Office, Budget Makeover, or Cozy Bedroom
3. **Generate 3 variations** - AI redesigns your room with subtle, moderate, and practical approaches
4. **Download your favorite** - Export as PNG to use as your decorating plan

### What Gets Changed
- Furniture layout and selection
- Lighting (types, placement, brightness)
- Storage and organization
- Color palette and accents
- Decor and accessories

### What Stays the Same
- Room architecture (walls, windows, doors)
- Camera angle and perspective
- Recognizable space layout

## Current architecture

- `src/App.jsx`: upload workflow, responsive dashboard, score trend, and share-card export.
- `server.js`: Express upload endpoint, delayed processing job, in-memory submission history, and Socket.io delivery.
- `vite.config.js`: local `/api` and WebSocket proxy.

The server's in-memory array is intentionally the only local persistence dependency. For deployment, replace that boundary with MongoDB and put the delayed callback behind BullMQ/Redis. The same event contract (`submission:complete`) can remain unchanged.

## Production adapters

The planned service adapters are intentionally not installed until credentials and deployment targets exist:

1. Firebase Admin verifies the client ID token in an Express auth middleware.
2. Cloudinary stores the uploaded original and returns a durable asset URL.
3. MongoDB stores users, submissions, palettes, and score snapshots.
4. BullMQ on Redis owns processing retries and concurrency.
5. A vision model replaces the deterministic local result with schema-validated JSON.
6. Puppeteer or node-canvas replaces the browser export with a server-rendered card.

This keeps the demo fast and cheap while preserving the seams needed for the complete deployed architecture.# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
