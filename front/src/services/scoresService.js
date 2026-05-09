import api from './api'

export const scoresService = {
  async getLeaderboard() {
    return await api.get('/scores/leaderboard')
  },

  async saveScore(scoreData) {
    return await api.post('/scores', scoreData)
  },

  async getAll() {
    return await api.get('/scores')
  }
}
