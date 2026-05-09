import api from './api'

export const questionsService = {
  async getAll() {
    return await api.get('/questions')
  },

  async getById(id) {
    return await api.get(`/questions/${id}`)
  }
}
