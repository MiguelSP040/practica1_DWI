import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import questionsRoutes from './routes/questions.routes.js'
import scoresRoutes from './routes/scores.routes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}))

app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'API Código Congelado',
    version: '1.0.0',
    endpoints: {
      questions: '/api/questions',
      scores: '/api/scores'
    }
  })
})

app.use('/api/questions', questionsRoutes)
app.use('/api/scores', scoresRoutes)

app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint no encontrado' })
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ 
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
  console.log(`📚 Documentación: http://localhost:${PORT}`)
})
