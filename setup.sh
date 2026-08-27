#!/bin/bash

# Roomtone Quick Setup Script

echo ""
echo "╔════════════════════════════════════════╗"
echo "║        ROOMTONE - QUICK SETUP         ║"
echo "╚════════════════════════════════════════╝"
echo ""

echo "Select your preferred AI provider:"
echo "  1. HuggingFace (Recommended - Free, Cloud)"
echo "  2. Ollama (Offline, Local, ~15GB)"
echo "  3. Demo Mode (Test UI, no transformations)"
echo "  4. Gemini (Paid - Best Quality)"
echo ""

read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo ""
        echo "📋 HuggingFace Setup"
        echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
        echo ""
        echo "Visit: https://huggingface.co/settings/tokens"
        echo "1. Create a new token (name: 'roomtone')"
        echo "2. Select 'Read' access"
        echo "3. Copy the token (starts with 'hf_')"
        echo ""
        read -p "Paste your HuggingFace token: " token

        if [[ $token == hf_* ]]; then
            cat > .env << EOF
PORT=3001
AI_PROVIDER=huggingface
HUGGINGFACE_API_KEY=$token
HUGGINGFACE_MODEL=stabilityai/stable-diffusion-2-inpainting
EOF
            echo ""
            echo "✅ .env file created successfully!"
            echo ""
            echo "Next steps:"
            echo "1. Terminal 1: npm run dev"
            echo "2. Terminal 2: npm run api"
            echo "3. Open http://localhost:5173"
            echo ""
        else
            echo "❌ Invalid token format"
        fi
        ;;

    2)
        echo ""
        echo "📋 Ollama Setup"
        echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
        echo ""
        echo "Visit: https://ollama.ai"
        echo "1. Download and install Ollama"
        echo "2. In a terminal, run: ollama serve"
        echo "3. In another terminal, run: ollama pull llava"
        echo ""
        read -p "Have you installed Ollama and run 'ollama pull llava'? (y/n): " ready

        if [[ $ready == "y" || $ready == "Y" ]]; then
            cat > .env << EOF
PORT=3001
AI_PROVIDER=ollama
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llava
EOF
            echo ""
            echo "✅ .env file created successfully!"
            echo ""
            echo "Next steps:"
            echo "1. Make sure 'ollama serve' is running"
            echo "2. Terminal 1: npm run dev"
            echo "3. Terminal 2: npm run api"
            echo "4. Open http://localhost:5173"
            echo ""
        fi
        ;;

    3)
        cat > .env << EOF
PORT=3001
AI_PROVIDER=demo
EOF
        echo ""
        echo "✅ Demo mode configured!"
        echo ""
        echo "The UI will work but images won't be transformed."
        echo "Once you're ready, upgrade to HuggingFace or Ollama."
        echo ""
        echo "Next steps:"
        echo "1. Terminal 1: npm run dev"
        echo "2. Terminal 2: npm run api"
        echo "3. Open http://localhost:5173"
        echo ""
        ;;

    4)
        echo ""
        echo "📋 Gemini Setup"
        echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
        echo ""
        echo "Visit: https://ai.google.dev"
        echo "1. Sign in with Google account"
        echo "2. Create an API key (requires billing info)"
        echo "3. Copy the key"
        echo ""
        read -p "Paste your Gemini API key: " token

        cat > .env << EOF
PORT=3001
AI_PROVIDER=gemini
GEMINI_API_KEY=$token
GEMINI_IMAGE_MODEL=gemini-2.5-flash-image
EOF
        echo ""
        echo "✅ .env file created!"
        echo "Note: Gemini requires billing. Monitor usage at https://ai.google.dev"
        echo ""
        ;;

    *)
        echo "❌ Invalid choice"
        ;;
esac

echo "For detailed setup guide, see: SETUP_GUIDE.md"
echo "Ready? Start both servers and visit http://localhost:5173"
echo ""
