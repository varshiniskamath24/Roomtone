# Roomtone - Quick Reference Card

## One-Minute Setup

```bash
# 1. Install dependencies
npm install

# 2. Choose your AI provider (pick ONE):
# Option A: Demo mode (fastest - no transformations)
# Option B: HuggingFace (free, cloud)
# Option C: Ollama (free, local)

# 3. Start both servers:
# Terminal 1:
npm run dev

# Terminal 2:
npm run api

# 4. Open browser
# Visit: http://localhost:5173
```

## Configuration Quick Reference

### Demo Mode (No Setup)
```powershell
# .env
AI_PROVIDER=demo
```
✅ Works immediately  
⚠️ No image transformations

### HuggingFace (Recommended Free)
```powershell
$env:AI_PROVIDER="huggingface"
$env:HUGGINGFACE_API_KEY="hf_YourTokenHere"
```
1. Get free token: [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
2. Update `.env` with token
3. Restart: `npm run api`

### Ollama (Free, Offline)
```powershell
$env:AI_PROVIDER="ollama"
```
1. Install: [ollama.ai](https://ollama.ai)
2. Run: `ollama serve` (in separate terminal)
3. Download model: `ollama pull llava`
4. Restart: `npm run api`

### Gemini (Paid - Best Quality)
```powershell
$env:AI_PROVIDER="gemini"
$env:GEMINI_API_KEY="your-api-key"
```
1. Get API key: [ai.google.dev](https://ai.google.dev)
2. Enable billing
3. Update `.env` with key

## File Reference

| File | Purpose | Edit? |
|------|---------|-------|
| `.env` | Your settings | ✏️ Yes |
| `src/App.jsx` | React UI | ✏️ Yes |
| `server.js` | API server | ✏️ Yes |
| `providers/design-provider.js` | AI providers | ✏️ Yes |
| `.env.example` | Template | Read only |

## Environment Variables

```
# Server
PORT=3001                    # API server port

# AI Provider (set ONE)
AI_PROVIDER=demo            # demo|huggingface|ollama|gemini

# HuggingFace (if using)
HUGGINGFACE_API_KEY=hf_...
HUGGINGFACE_MODEL=stabilityai/stable-diffusion-2-inpainting

# Ollama (if using)
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llava

# Gemini (if using)
GEMINI_API_KEY=your-key-here
GEMINI_IMAGE_MODEL=gemini-2.5-flash-image
```

## Common Commands

```bash
# Development
npm run dev          # Start frontend (port 5173)
npm run api          # Start API server (port 3001)
npm run build        # Build for production
npm run lint         # Check code quality

# Setup
./setup.ps1          # Windows: interactive setup
./setup.sh           # Mac/Linux: interactive setup

# Testing
curl http://localhost:3001/api/health  # Check API is running
```

## Design Styles (for reference)

| ID | Style | Vibe |
|----|-------|------|
| `warm-modern` | Soft, useful, natural | Modern comfort |
| `scandinavian` | Bright, minimal, calm | Zen simplicity |
| `japandi` | Quiet, warm wood, simple | Japanese + Scandinavian |
| `home-office` | Focused, breathing room | Productivity |
| `budget-makeover` | Practical, affordable | Maximum impact |
| `cozy-bedroom` | Layered light, restful | Comfort zone |

## UI Workflow

1. **Upload** → Drag photo or click to browse
2. **Select Style** → Choose design direction
3. **Generate** → Click "Generate 3 room ideas"
4. **Wait** → Processing 3 variations (~15-60s)
5. **Compare** → Click between Option 1/2/3
6. **Download** → Save as PNG

## Deployment Checklist

- [ ] Test locally with all providers
- [ ] Set environment variables on server
- [ ] Use strong/random API keys
- [ ] Set up CORS for your domain
- [ ] Add monitoring/logging
- [ ] Implement rate limiting
- [ ] Add authentication
- [ ] Backup generated images
- [ ] Monitor cloud API usage/costs

## Debugging

```bash
# Check API is running
curl http://localhost:3001/api/health

# Check if frontend can reach API
# Open browser DevTools → Network tab
# Upload image and watch requests

# View detailed logs
tail -f api.log  # Mac/Linux
Get-Content api.log -Wait  # Windows PowerShell

# Check .env is being loaded
node -e "console.log(process.env.AI_PROVIDER)"
```

## Performance Tips

### Speed Up HuggingFace
- First request of day is slower (model loading)
- Subsequent requests are cached and faster
- Batch requests during off-peak hours

### Speed Up Ollama
- Use GPU acceleration if available
- Close other apps to free up RAM
- Use smaller model if needed

### Reduce Latency
- Keep frontend and API on same machine during dev
- Deploy API closer to users in production
- Use CDN for image delivery

## Cost Comparison

| Provider | Cost | Limit | Setup |
|----------|------|-------|-------|
| Demo | Free | Unlimited | 0 min |
| HuggingFace | Free | 30k/month | 5 min |
| Ollama | Free | Unlimited | 15 min |
| Gemini | $$ | Pay-per-use | 5 min |

## Common Issues

| Issue | Fix |
|-------|-----|
| "API not configured" | Choose provider (see above) |
| Slow first request | HuggingFace warming up - normal |
| "Connection refused" | Check both servers running |
| Blurry output | Try larger/clearer input photo |
| Rate limited | Wait 1 hour or upgrade plan |

## Need Help?

1. **Setup issues** → See `SETUP_GUIDE.md`
2. **Features overview** → See `FEATURES.md`
3. **API docs** → See `server.js`
4. **UI code** → See `src/App.jsx`
5. **AI providers** → See `providers/design-provider.js`

## Quick Links

- **HuggingFace Setup**: [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
- **Ollama Download**: [ollama.ai](https://ollama.ai)
- **Gemini API**: [ai.google.dev](https://ai.google.dev)
- **Documentation**: See `SETUP_GUIDE.md` in project root

---

**Version**: 1.0.0  
**Last Updated**: August 2026  
**Status**: Ready for production with free providers ✅

