import 'dotenv/config'
import express from 'express'
import http from 'node:http'
import multer from 'multer'
import { Server } from 'socket.io'
import crypto from 'node:crypto'
import { generateRoomDesign } from './providers/design-provider.js'

const app = express()
const server = http.createServer(app)
const io = new Server(server, { cors: { origin: '*' } })
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } })
const submissions = []

app.use(express.json())

app.get('/api/health', (_request, response) => response.json({ ok: true, service: 'roomtone-api' }))

app.get('/api/submissions', (_request, response) => response.json(submissions))

app.post('/api/design', upload.single('image'), async (request, response) => {
  if (!request.file) return response.status(400).json({ error: 'An image is required.' })
  try {
    console.log(`[API] Design request started. Provider: ${process.env.AI_PROVIDER}`)
    const image = await generateRoomDesign({ image: request.file.buffer, mimeType: request.file.mimetype, prompt: request.body.prompt })
    const provider = process.env.AI_PROVIDER || 'demo'
    console.log(`[API] Design generated successfully with ${provider}`)
    return response.json({ image, provider, message: provider === 'demo' ? 'Demo mode: Add HUGGINGFACE_API_KEY for real transformations' : undefined })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Image design request failed.'
    console.error(`[API] Design error: ${message}`)
    return response.status(message.includes('not configured') ? 503 : 502).json({ error: message })
  }
})

app.post('/api/submissions', upload.single('image'), (request, response) => {
  if (!request.file) return response.status(400).json({ error: 'An image is required.' })
  const id = crypto.randomUUID()
  const submission = { id, status: 'processing', createdAt: new Date().toISOString(), filename: request.file.originalname }
  submissions.unshift(submission)
  response.status(202).json(submission)

  setTimeout(() => {
    const complete = { ...submission, status: 'complete', result: { overall: 86, clutter: 72, harmony: 84, lighting: 59 } }
    const index = submissions.findIndex((item) => item.id === id)
    submissions[index] = complete
    io.emit('submission:complete', complete)
  }, 1800)
})

io.on('connection', (socket) => socket.emit('connected', { message: 'Roomtone is listening.' }))

const port = process.env.PORT || 3001
server.listen(port, () => console.log(`Roomtone API listening on http://localhost:${port}`))