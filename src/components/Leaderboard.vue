<template>
  <div class="leaderboard-container">
    <h2>🏆 Sky Runner Top Scores</h2>
    <button @click="loadScores" class="refresh-btn">Fetch Leaderboard</button>
    
    <ul v-if="scores.length > 0" class="score-list">
      <li v-for="entry in scores" :key="entry.id" class="score-item">
        <span class="player-name">{{ entry.name }}</span>
        <span class="player-score">{{ entry.highScore }} pts</span>
      </li>
    </ul>
    <p v-else class="loading-text">No scores loaded yet. Click fetch!</p>
  </div>
</template>

<script>
import gameService from '../services/gameService'

export default {
  data() {
    return {
      scores: []
    }
  },
  methods: {
    async loadScores() {
      this.scores = await gameService.fetchHighScores()
    }
  },
  mounted() {
    this.loadScores() // Automatically load on mount
  }
}
</script>

<style scoped>
.leaderboard-container {
  width: 70%;
  margin: 30px auto;
  text-align: center;
  font-family: Arial, sans-serif;
}
.refresh-btn {
  background-color: #4caf50;
  color: white;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  font-size: 16px;
  border-radius: 5px;
  margin-bottom: 20px;
}
.score-list {
  list-style-type: none;
  padding: 0;
  max-width: 400px;
  margin: 0 auto;
}
.score-item {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  border-bottom: 1px solid #ccc;
  font-size: 18px;
}
.player-name { font-weight: bold; }
.player-score { color: #2196f3; font-weight: bold; }
</style>
