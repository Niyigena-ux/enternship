import axios from 'axios'

const API_BASE_URL = 'https://typicode.com' // Using a reliable public test API

export default {
  // POST request: Send player score data
  async submitHighScore(playerName, score) {
    try {
      const response = await axios.post(`${API_BASE_URL}/posts`, {
        name: playerName,
        highScore: score
      })
      console.log('Score submitted successfully:', response.data)
      return response.data
    } catch (error) {
      console.error('Failed to submit score to backend:', error)
    }
  },

  // GET request: Fetch leaderboard data
  async fetchHighScores() {
    try {
      const response = await axios.get(`${API_BASE_URL}/posts?_limit=5`)
      // Mocking leaderboard transformation since we are using a placeholder API
      return response.data.map((item, index) => ({
        id: item.id,
        name: `Player_${item.id}`,
        highScore: 100 - index * 10
      }))
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error)
      return []
    }
  }
}
