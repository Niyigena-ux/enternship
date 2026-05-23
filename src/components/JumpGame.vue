<template>
  <div class="game-container">

    <h1>Sky Runner</h1>

    <h2>Score: {{ currentScore }}</h2>

    <h3>Difficulty: {{ currentDifficulty }}</h3>

    <div v-if="gameOver" class="game-over">
      GAME OVER
    </div>

    <!-- PLAYER -->
    <div
      class="player"
      :style="{ bottom: playerBottom + 'px' }"
    ></div>

    <!-- OBSTACLE -->
    <div
      class="obstacle"
      :style="{ left: obstaclePosition + 'px' }"
    ></div>

  </div>
</template>

<script>

import jumpSoundFile from '../assets/jump.mp3'
import scoreSoundFile from '../assets/points.mp3'
import musicFile from '../assets/background.mp3'

import { mapGetters, mapActions } from 'vuex'
// IMPORT THE HIGHSCORE SERVICE
import gameService from '../services/gameService'

export default {

  data() {
    return {
      playerBottom: 0,
      obstaclePosition: 600,
      gameOver: false,
      isJumping: false,
      animationId: null
    }
  },

  computed: {
    ...mapGetters([
      'currentScore',
      'currentDifficulty'
    ])
  },

  methods: {

    ...mapActions([
      'addScore',
      'changeDifficulty'
    ]),

    playSound(soundName) {

      let audio

      if (soundName === 'jump') {
        audio = new Audio(jumpSoundFile)
      }

      if (soundName === 'score') {
        audio = new Audio(scoreSoundFile)
      }

      audio.play()
    },

    playMusic() {

      const music = new Audio(musicFile)

      music.loop = true

      music.volume = 0.3

      music.play()
    },

    jump() {

      if (this.isJumping || this.gameOver) return

      this.playSound('jump')

      this.isJumping = true

      let upInterval = setInterval(() => {

        if (this.playerBottom >= 150) {

          clearInterval(upInterval)

          let downInterval = setInterval(() => {

            if (this.playerBottom <= 0) {

              clearInterval(downInterval)

              this.isJumping = false

            } else {

              this.playerBottom -= 5

            }

          }, 20)

        } else {

          this.playerBottom += 5

        }

      }, 20)
    },

    gameLoop() {

      if (this.gameOver) return

      this.obstaclePosition -= (5 + this.currentDifficulty)

      // RESET OBSTACLE
      if (this.obstaclePosition < -50) {

        this.obstaclePosition = 600

        this.addScore()

        this.playSound('score')

        // Increase difficulty every 5 points
        if (this.currentScore % 5 === 0) {

          this.changeDifficulty(this.currentDifficulty + 1)

        }
      }

      this.checkCollision()

      this.animationId = requestAnimationFrame(this.gameLoop)
    },

    // ASYNC METHOD TO CAPTURE COLLISION AND POST DATA TO BACKEND
    async checkCollision() {

      if (
        this.obstaclePosition < 100 &&
        this.obstaclePosition > 50 &&
        this.playerBottom < 50
      ) {

        this.gameOver = true

        cancelAnimationFrame(this.animationId)

        // Delay prompt slightly so player sees the "GAME OVER" screen first
        setTimeout(async () => {
          const playerName = prompt('Game Over! Enter your name for the leaderboard:')
          
          if (playerName) {
            // Send player's name and current score via Axios service
            await gameService.submitHighScore(playerName, this.currentScore)
          }
        }, 300)
      }
    },

    handleKeyPress(event) {

      if (event.code === 'Space') {

        this.jump()

      }
    }
  },

  mounted() {

    this.playMusic()

    window.addEventListener('keydown', this.handleKeyPress)

    this.gameLoop()
  },

  beforeUnmount() {

    window.removeEventListener('keydown', this.handleKeyPress)

    cancelAnimationFrame(this.animationId)
  }
}
</script>

<style scoped>

.game-container {

  position: relative;
  width: 70%;
  height: 400px;
  border: 3px solid black;
  overflow: hidden;
  background: linear-gradient(skyblue, white);
  margin-left:250px;
}

.player {

  position: absolute;
  width: 50px;
  height: 50px;
  background: blue;
  left: 50px;
}

.obstacle {

  position: absolute;
  width: 50px;
  height: 50px;
  background: red;
  bottom: 0;
}

.game-over {

  color: red;
  font-size: 40px;
  text-align: center;
  margin-top: 20px;
}
</style>
