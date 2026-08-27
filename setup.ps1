# Roomtone Quick Setup Script
# This script helps you configure Roomtone for AI room redesigns

param(
    [string]$Provider = "huggingface"
)

Write-Host "`n╔════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║        ROOMTONE - QUICK SETUP         ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════╝`n" -ForegroundColor Cyan

Write-Host "Select your preferred AI provider:" -ForegroundColor Green
Write-Host "  1. HuggingFace (Recommended - Free, Cloud)" -ForegroundColor Yellow
Write-Host "  2. Ollama (Offline, Local, ~15GB)" -ForegroundColor Yellow
Write-Host "  3. Demo Mode (Test UI, no transformations)" -ForegroundColor Yellow
Write-Host "  4. Gemini (Paid - Best Quality)" -ForegroundColor Yellow

$choice = Read-Host "`nEnter your choice (1-4)"

switch($choice) {
    "1" {
        Write-Host "`n📋 HuggingFace Setup" -ForegroundColor Green
        Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

        Write-Host "`nVisit: https://huggingface.co/settings/tokens" -ForegroundColor Cyan
        Write-Host "1. Create a new token (name: 'roomtone')"
        Write-Host "2. Select 'Read' access"
        Write-Host "3. Copy the token (starts with 'hf_')`n"

        $token = Read-Host "Paste your HuggingFace token"

        if ($token -match "^hf_") {
            @"
PORT=3001
AI_PROVIDER=huggingface
HUGGINGFACE_API_KEY=$token
HUGGINGFACE_MODEL=stabilityai/stable-diffusion-2-inpainting
"@ | Out-File -FilePath ".env" -Encoding UTF8

            Write-Host "`n✅ .env file created successfully!" -ForegroundColor Green
            Write-Host "`nNext steps:" -ForegroundColor Yellow
            Write-Host "1. Terminal 1: npm run dev"
            Write-Host "2. Terminal 2: npm run api"
            Write-Host "3. Open http://localhost:5173`n"
        } else {
            Write-Host "❌ Invalid token format" -ForegroundColor Red
        }
    }

    "2" {
        Write-Host "`n📋 Ollama Setup" -ForegroundColor Green
        Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

        Write-Host "`nVisit: https://ollama.ai" -ForegroundColor Cyan
        Write-Host "1. Download and install Ollama"
        Write-Host "2. In a terminal, run: ollama serve"
        Write-Host "3. In another terminal, run: ollama pull llava`n"

        $ready = Read-Host "Have you installed Ollama and run 'ollama pull llava'? (y/n)"

        if ($ready -eq "y" -or $ready -eq "Y") {
            @"
PORT=3001
AI_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llava
"@ | Out-File -FilePath ".env" -Encoding UTF8

            Write-Host "`n✅ .env file created successfully!" -ForegroundColor Green
            Write-Host "`nNext steps:" -ForegroundColor Yellow
            Write-Host "1. Make sure 'ollama serve' is running"
            Write-Host "2. Terminal 1: npm run dev"
            Write-Host "3. Terminal 2: npm run api"
            Write-Host "4. Open http://localhost:5173`n"
        }
    }

    "3" {
        @"
PORT=3001
AI_PROVIDER=demo
"@ | Out-File -FilePath ".env" -Encoding UTF8

        Write-Host "`n✅ Demo mode configured!" -ForegroundColor Green
        Write-Host "`nThe UI will work but images won't be transformed." -ForegroundColor Yellow
        Write-Host "Once you're ready, upgrade to HuggingFace or Ollama.`n"
        Write-Host "Next steps:" -ForegroundColor Yellow
        Write-Host "1. Terminal 1: npm run dev"
        Write-Host "2. Terminal 2: npm run api"
        Write-Host "3. Open http://localhost:5173`n"
    }

    "4" {
        Write-Host "`n📋 Gemini Setup" -ForegroundColor Green
        Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

        Write-Host "`nVisit: https://ai.google.dev" -ForegroundColor Cyan
        Write-Host "1. Sign in with Google account"
        Write-Host "2. Create an API key (requires billing info)"
        Write-Host "3. Copy the key`n"

        $token = Read-Host "Paste your Gemini API key"

        @"
PORT=3001
AI_PROVIDER=gemini
GEMINI_API_KEY=$token
GEMINI_IMAGE_MODEL=gemini-2.5-flash-image
"@ | Out-File -FilePath ".env" -Encoding UTF8

        Write-Host "`n✅ .env file created!" -ForegroundColor Green
        Write-Host "Note: Gemini requires billing. Monitor usage at https://ai.google.dev`n"
    }

    default {
        Write-Host "`n❌ Invalid choice" -ForegroundColor Red
    }
}

Write-Host "For detailed setup guide, see: SETUP_GUIDE.md" -ForegroundColor Cyan
Write-Host "Ready? Start both servers and visit http://localhost:5173`n" -ForegroundColor Green
