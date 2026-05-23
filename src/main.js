import { createApp } from 'vue'
import App from './App.vue'
import store from './store' // 1. Import the store

const app = createApp(App)

app.use(store) // 2. Tell Vue to use the store

app.mount('#app')
