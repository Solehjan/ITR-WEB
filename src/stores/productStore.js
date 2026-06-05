import { defineStore } from 'pinia';
import { ref } from 'vue';
import api from '../api/index.js';

export const useProductStore = defineStore('product', () => {
  const productInfo = ref(null);

  const getProduct = async () => {
    try {
      const response = await api.get('product.json');
      productInfo.value = response.data;
    } catch (error) {
      console.error('Ошибка загрузки товара:', error);
    }
  };

  return { productInfo, getProduct };
});