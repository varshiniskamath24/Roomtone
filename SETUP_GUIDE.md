# Roomtone Setup Guide - Free AI Interior Design

This guide walks you through setting up Roomtone to generate AI-powered room redesigns **without paying for API keys**.

## Table of Contents
1. [Quick Start (Demo Mode)](#quick-start-demo-mode)
2. [Setup with HuggingFace (Recommended)](#setup-with-huggingface)
3. [Setup with Ollama (Offline)](#setup-with-ollama)
4. [Troubleshooting](#troubleshooting)

---

## Quick Start (Demo Mode)

Get the UI working immediately without any setup:

```bash
# Terminal 1 - Install and start frontend
npm install
npm run dev
```

```bash
# Terminal 2 - Start API server
npm run api
```

Then open `http://localhost:5173` in your browser. Upload a room photo and click "Generate 3 room ideas". The images will be returned as-is (no transformation), but the full UI flow works. This is perfect for testing and understanding the application.

**Status indicator**: Watch for "DESIGN UNAVAILABLE" message at the top right of the results panel.

---

## Setup with HuggingFace (Recommended)

### Why HuggingFace?
- ✅ Completely FREE (30,000 requests/month)
- ✅ No installation needed
- ✅ Uses state-of-the-art Stable Diffusion models
- ✅ Great image quality

### Step 1: Create a HuggingFace Account
1. Go to [huggingface.co](https://huggingface.co)
2. Click "Sign Up" and create a free account
3. Verify your email

### Step 2: Generate an API Token
1. Go to [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
2. Click "New token"
3. Name it something like "roomtone"
4. Select "Read" access level
5. Click "Generate" and copy the token (keep it secret!)

### Step 3: Configure Roomtone
Update your `.env` file:

```
PORT=3001
AI_PROVIDER=huggingface
HUGGINGFACE_API_KEY=hf_YourTokenHere
HUGGINGFACE_MODEL=stabilityai/stable-diffusion-2-inpainting
```

Replace `hf_YourTokenHere` with your actual token.

### Step 4: Restart and Test
```bash
# Restart the API server (Terminal 2)
npm run api
```

Upload a room photo and generate designs. You should now see AI-transformed images!

**First request might be slow** (10-30 seconds) as the model loads. Subsequent requests are faster.

---

## Setup with Ollama (Offline)

### Why Ollama?
- ✅ Completely FREE (no API keys needed)
- ✅ Runs locally on your machine (100% private, no cloud)
- ✅ Works offline
- ✅ Unlimited requests
- ⚠️ Requires 8GB+ RAM and ~15GB disk space
- ⚠️ Slower than cloud services (30-60 seconds per image)

### Step 1: Install Ollama
1. Download from [ollama.ai](https://ollama.ai)
2. Install and complete setup
3. Open a new terminal and run:
   ```bash
   ollama serve
   ```
   This starts the Ollama service. Leave it running.

### Step 2: Download a Vision Model (One-Time)
In a different terminal, download the model:
```bash
ollama pull llava
```

This downloads ~5GB and might take a few minutes depending on your internet.

### Step 3: Configure Roomtone
Update your `.env` file:

```
PORT=3001
AI_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llava
```

### Step 4: Restart and Test
```bash
# Restart the API server (Terminal 2)
npm run api
```

Make sure Ollama is still running (`ollama serve` in its own terminal), then test with a room photo.

**Performance**: Each redesign takes 30-60 seconds. This is normal for local processing.

---

## Comparison Table

| Feature | Demo | HuggingFace | Ollama | Gemini (Paid) |
|---------|------|-------------|--------|---------------|
| Cost | Free | Free | Free | $ |
| Setup Time | 0 min | 5 min | 15 min | 5 min |
| Speed | Instant | Fast (5-20s) | Slow (30-60s) | Fast (3-10s) |
| Image Quality | None | Excellent | Good | Excellent |
| Privacy | ✅ Local | ❌ Cloud | ✅ Local | ❌ Cloud |
| Monthly Limit | None | 30k req | Unlimited | $ |

---

## Upgrading Later

Your code is designed to switch providers easily:

1. Got a paid API? Just update `.env` and restart
2. Want to move from HuggingFace to Ollama? Change two lines in `.env`
3. Database, auth, and storage are swappable too (see README.md)

---

## Troubleshooting

### "Image design is not configured"
You're running in demo mode. Choose HuggingFace or Ollama setup above.

### HuggingFace: "Invalid API token"
- Copy/paste your token again (check for spaces)
- Generate a new token at [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
- Restart: `npm run api`

### HuggingFace: "Model loading..." (stuck for >2 minutes)
- Free tier occasionally queues requests
- Wait or upgrade to Pro, or try Ollama instead

### Ollama: "Connection refused"
- Make sure `ollama serve` is running in another terminal
- Check it's listening on `http://localhost:11434`

### Ollama: "Model not found"
- Run `ollama pull llava` in a terminal
- Wait for download to complete
- Restart the Roomtone API

### Images look wrong/blurry
- HuggingFace: Try different model (e.g., `runwayml/stable-diffusion-v1-5`)
- Ollama: Model is generating something; quality depends on the model
- Both: Larger/clearer input photos help

### Need more help?
- Check `.env.example` for all available options
- Review `providers/design-provider.js` to see how providers work
- Open an issue with error logs from the API server

---

## Next Steps

Once you have redesigns working:
1. **Test with real room photos** - Upload your own photos
2. **Try different styles** - Compare Scandinavian vs. Japandi approaches
3. **Collect feedback** - Share results with friends
4. **Deploy to production** - See README.md for MongoDB, Auth, and deployment adapters

---

## Free Tier Limits Reference

### HuggingFace
- 30,000 free API calls/month
- Request limit: ~50 requests/hour
- Rate limit: Don't run 20 requests simultaneously
- Model loading: First request of the day might be slow (model warmup)

### Ollama
- No limits - everything is local
- Speed depends on your computer's CPU/GPU
- GPU acceleration: [See Ollama docs](https://github.com/ollama/ollama) for NVIDIA/AMD setup

