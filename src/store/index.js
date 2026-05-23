import { createStore } from 'vuex'

export default createStore({
  state: {
    gameScore: 0,
    difficultyLevel: 1
  },
  
  getters: {
    currentScore(state) {
      return state.gameScore
    },
    currentDifficulty(state) {
      return state.difficultyLevel
    }
  },
  
  mutations: {
    INCREMENT_SCORE(state) {
      state.gameScore++
    },
    SET_DIFFICULTY(state, payload) {
      state.difficultyLevel = payload
    },
    RESET_GAME_STATE(state) {
      state.gameScore = 0
      state.difficultyLevel = 1
    }
  },
  
  actions: {
    addScore({ commit }) {
      commit('INCREMENT_SCORE')
    },
    changeDifficulty({ commit }, newDifficulty) {
      commit('SET_DIFFICULTY', newDifficulty)
    },
    resetGame({ commit }) {
      commit('RESET_GAME_STATE')
    }
  }
})
