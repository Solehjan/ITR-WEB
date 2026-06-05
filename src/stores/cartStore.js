import { defineStore } from 'pinia';
import { ref } from 'vue';
import api from '../api/index.js';

export const useCartStore = defineStore('cart', () => {
  const cartItems = ref([]); // Состояние (State)

  // Действие (Action): Получить корзину
  const getCart = async () => {
    try {
      const response = await api.get('cart.json');
      cartItems.value = response.data;
    } catch (error) {
      console.error('Ошибка загрузки корзины:', error);
    }
  };

  // Действие (Action): Удалить товар (имитация работы локально)
  const removeCartItem = (id) => {
    cartItems.value = cartItems.value.filter(item => item.id !== id);
  };

  return { cartItems, getCart, removeCartItem };
});