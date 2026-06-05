import axios from 'axios';

// Создаем настроенный экземпляр axios
const api = axios.create({
  baseURL: '/api/', // Все запросы будут идти в нашу папку public/api/
  timeout: 5000,    // Если сервер не ответит за 5 секунд, выдаст ошибку
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;