# Roomtone Features

## Current Features ✅

### 1. Room Upload & Preview
- Drag-and-drop room photo upload
- Support for JPG/PNG up to 10MB
- Real-time image preview
- One-click image removal

### 2. Design Style Selection
Choose from 6 interior design styles, each with unique characteristics:

| Style | Description | Best For |
|-------|-------------|----------|
| **Warm Modern** | Soft neutrals, useful storage, natural textures | General use |
| **Scandinavian** | Bright, calm, minimal, easy to live with | Small spaces |
| **Japandi** | Quiet forms, warm wood, intentional simplicity | Zen vibes |
| **Home Office** | Focused workspace with room to breathe | Remote workers |
| **Budget Makeover** | High-impact changes using affordable pieces | Limited budget |
| **Cozy Bedroom** | Layered light, comfort, and restful palette | Bedrooms |

### 3. AI Room Redesign (3 Variations)
- Generate 3 different room redesigns in parallel
- Conservative, moderate, and practical approaches
- Preserves room architecture and camera angle
- Changes furniture, lighting, storage, decor, and colors
- Works with multiple AI providers (HuggingFace, Ollama, Gemini, Demo)

### 4. Results Comparison
- View all 3 design options side-by-side
- Compare each variant with the original
- Toggle between original and redesigned versions
- High-quality image display

### 5. Download & Export
- Download individual redesigns as PNG
- Automatic naming: `roomtone-[style]-[option].png`
- Use as decorating reference

### 6. Design Guidance
- 3 actionable tips for each style
- Practical advice for implementation
- DIY-friendly suggestions

## Planned Features 🚀

### Authentication
- User accounts (Firebase)
- Save favorite designs
- Track design history

### Design History Dashboard
- View all previous submissions
- Trend analysis (your design evolution)
- Compare designs across time

### Advanced Features
- Before/after split view
- Design scoring with detailed breakdown
- Shareable design cards
- Mobile app

### Production Infrastructure
- MongoDB for persistent storage
- Redis + BullMQ for processing queue
- Cloudinary for image storage
- Server-side export (Puppeteer/node-canvas)

## Technical Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool + dev server
- **Lucide React** - Icons
- **Recharts** - Analytics (future)
- **Tailwind/Custom CSS** - Styling

### Backend
- **Node.js + Express** - API server
- **Socket.io** - Real-time updates
- **Multer** - File upload handling
- **Crypto** - Unique ID generation

### AI Providers
- **HuggingFace Inference API** - Cloud-based (free tier: 30k/month)
- **Ollama** - Local, offline Stable Diffusion
- **Google Gemini** - Paid, highest quality
- **Demo Mode** - UI testing without transformations

## Architecture

```
┌─────────────────────────────────────────┐
│         React Frontend (Vite)           │
│  • Upload workflow                      │
│  • Design selection                     │
│  • Results gallery                      │
│  • Download export                      │
└──────────────┬──────────────────────────┘
               │
        POST /api/design
               │
    ┌──────────▼──────────┐
    │   Express Server    │
    │  • File upload      │
    │  • Routing          │
    │  • Socket.io        │
    └──────────┬──────────┘
               │
        ┌──────┴────────────────────────────┐
        │                                   │
    ┌───▼────────┐  ┌──────────┐  ┌───────▼──┐
    │ HuggingFace│  │  Ollama  │  │  Gemini  │
    │   Cloud    │  │  Local   │  │   Cloud  │
    └────────────┘  └──────────┘  └──────────┘
```

## File Structure

```
project3/
├── src/
│   ├── App.jsx              # Main React component
│   ├── App.css              # Styling
│   └── main.jsx             # React root
├── providers/
│   └── design-provider.js   # AI provider implementations
├── server.js                # Express API server
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies
├── .env                     # Configuration (generated)
├── .env.example             # Template
├── README.md                # Main documentation
├── SETUP_GUIDE.md          # Detailed setup instructions
├── FEATURES.md             # This file
├── setup.ps1               # Windows setup script
└── setup.sh                # Mac/Linux setup script
```

## Performance Metrics

| Metric | Demo | HuggingFace | Ollama | Gemini |
|--------|------|-------------|--------|--------|
| Upload time | <1s | <1s | <1s | <1s |
| Processing time | 0.1s | 5-20s | 30-60s | 3-10s |
| Total per design | <1s | 5-20s | 30-60s | 3-10s |
| 3 designs total | <3s | 15-60s | 90-180s | 9-30s |
| Image quality | None* | Excellent | Good | Excellent |
| Cost | Free | Free** | Free | $ |

*Demo mode returns original image  
**HuggingFace: 30k requests/month free tier

## Getting Started Checklist

- [ ] Clone/download repository
- [ ] Run `npm install`
- [ ] Choose provider (setup.ps1 or setup.sh)
- [ ] Start frontend: `npm run dev`
- [ ] Start API: `npm run api`
- [ ] Upload test room photo
- [ ] Generate designs
- [ ] Download and compare results

## Troubleshooting

**See SETUP_GUIDE.md for detailed troubleshooting**

Quick fixes:
- API not responding? Check both servers are running
- Images not transforming? Check AI_PROVIDER in .env
- Slow performance? Normal for Ollama; upgrade to HuggingFace
- Image quality issues? Try different input photos or upgrade AI provider

## Future Enhancements

1. **User Authentication** - Save designs to account
2. **Design History** - Track your design evolution
3. **Collaboration** - Share designs with friends
4. **Mobile App** - iOS/Android version
5. **Voice Guidance** - Describe changes via AI
6. **3D Preview** - Augmented Reality mockups
7. **Marketplace** - Shop products from designs
8. **Designer Network** - Connect with professionals

