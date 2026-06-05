import { createApp } from 'vue'
import { createPinia } from 'pinia' 
import App from './App.vue'
import router from './router'

const app = createApp(App)
const pinia = createPinia() // Создаем экземпляр

app.use(pinia) // Подключаем к приложению
app.use(router)
app.mount('#app')