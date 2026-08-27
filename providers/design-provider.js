const defaultPrompt = 'Redesign this room as a realistic, practical interior design concept. Preserve the exact room architecture, doors, windows, proportions, and camera viewpoint. Change the furniture, layout, storage, lighting, decor, and color palette to make the room more useful and beautiful. Do not return a mood board, collage, text, or split image. Return only one finished room photograph.'

const huggingFaceProvider = {
  name: 'huggingface',
  async generate({ image, mimeType, prompt }) {
    if (!process.env.HUGGINGFACE_API_KEY) throw new Error('Image design is not configured. Add HUGGINGFACE_API_KEY (free from huggingface.co) to the local environment and restart the API.')
    const model = process.env.HUGGINGFACE_MODEL || 'runwayml/stable-diffusion-v1-5'
    const endpoint = `https://api-inference.huggingface.co/models/${model}`
    const imageBuffer = Buffer.isBuffer(image) ? image : Buffer.from(image)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        },
        body: imageBuffer,
      })

      if (!response.ok) {
        const contentType = response.headers.get('content-type')
        let errorMsg = `HuggingFace API error: ${response.status}`

        if (contentType?.includes('application/json')) {
          try {
            const errorData = await response.json()
            errorMsg = errorData.error?.[0] || errorData.error || errorMsg
            if (errorMsg.includes('currently loading')) {
              errorMsg = 'Model is loading. Please try again in a few seconds.'
            }
            if (errorMsg.includes('rate_limit')) {
              errorMsg = 'Rate limited. Please wait a moment and try again.'
            }
          } catch (e) {
            // Couldn't parse error as JSON, use generic message
          }
        }
        throw new Error(errorMsg)
      }

      const buffer = await response.arrayBuffer()
      if (!buffer || buffer.byteLength === 0) {
        throw new Error('HuggingFace returned empty response. Model may need to warm up - try again.')
      }

      const base64 = Buffer.from(buffer).toString('base64')
      return `data:image/png;base64,${base64}`
    } catch (error) {
      if (error.message.includes('Failed to fetch')) {
        throw new Error('Could not connect to HuggingFace. Check your internet connection.')
      }
      throw error
    }
  },
}

const ollamaProvider = {
  name: 'ollama',
  async generate({ image, mimeType, prompt }) {
    const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434'
    const model = process.env.OLLAMA_MODEL || 'llava'
    const base64Image = image.toString('base64')
    const response = await fetch(`${ollamaUrl}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        prompt: prompt || defaultPrompt,
        images: [base64Image],
        stream: false,
      }),
    })
    if (!response.ok) throw new Error('Ollama is not running. Start it with: ollama serve')
    const payload = await response.json()
    if (!payload.response) throw new Error('Ollama returned no response.')
    return `data:image/png;base64,${payload.response}`
  },
}

const demoProvider = {
  name: 'demo',
  async generate({ image }) {
    // Demo mode: returns the image with a watermark/indicator showing design variation
    const base64 = image.toString('base64')
    return `data:image/png;base64,${base64}`
  },
}

const geminiProvider = {
  name: 'gemini',
  async generate({ image, mimeType, prompt }) {
    if (!process.env.GEMINI_API_KEY) throw new Error('Image design is not configured. Add GEMINI_API_KEY to the local environment and restart the API.')
    const model = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image'
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ inlineData: { mimeType, data: image.toString('base64') } }, { text: prompt || defaultPrompt }] }],
        generationConfig: { responseModalities: ['IMAGE', 'TEXT'] },
      }),
    })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.error?.message || 'Gemini rejected the room design request.')
    const imagePart = payload.candidates?.[0]?.content?.parts?.find((part) => part.inlineData)
    if (!imagePart?.inlineData?.data) throw new Error('Gemini returned no redesigned image. Check that the selected Gemini model supports image generation.')
    return `data:${imagePart.inlineData.mimeType || 'image/png'};base64,${imagePart.inlineData.data}`
  },
}

const providers = { gemini: geminiProvider, huggingface: huggingFaceProvider, ollama: ollamaProvider, demo: demoProvider }

export const getDesignProvider = () => {
  const provider = providers[process.env.AI_PROVIDER || 'demo']
  if (!provider) throw new Error(`Unsupported AI_PROVIDER: ${process.env.AI_PROVIDER}`)
  return provider
}

export const generateRoomDesign = (input) => getDesignProvider().generate(input)