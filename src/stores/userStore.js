import { defineStore } from 'pinia';
import { ref } from 'vue';
import api from '../api/index.js';

export const useUserStore = defineStore('user', () => {
  const user = ref(null);
  const perks = ref([]); // Преимущества для страницы регистрации

  const getUser = async () => {
    // Здесь мог бы быть запрос за данными профиля
    console.log('Получение данных пользователя');
  };

  const getRegistrationPerks = async () => {
    try {
      const response = await api.get('registration.json');
      perks.value = response.data;
    } catch (error) {
      console.error('Ошибка загрузки преимуществ:', error);
    }
  };

  const registration = async (userData) => {
    // Имитация отправки данных на сервер
    console.log('Отправка данных регистрации на сервер:', userData);
    alert('Регистрация прошла успешно!');
  };

  return { user, perks, getUser, getRegistrationPerks, registration };
});