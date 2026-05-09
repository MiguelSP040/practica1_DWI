const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

class ApiService {
  async get(endpoint) {
    try {
      const response = await fetch(`${API_URL}${endpoint}`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Error en GET:', error)
      throw error
    }
  }

  async post(endpoint, data) {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Error en POST:', error)
      throw error
    }
  }
}

export default new ApiService()
