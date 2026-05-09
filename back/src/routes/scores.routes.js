import express from 'express'
import { 
  getScores, 
  createScore,
  getLeaderboard
} from '../controllers/scores.controller.js'

const router = express.Router()

router.get('/', getScores)
router.get('/leaderboard', getLeaderboard)
router.post('/', createScore)

export default router
