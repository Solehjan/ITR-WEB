import { defineStore } from 'pinia';
import { ref } from 'vue';
import api from '../api/index.js';

export const useCatalogStore = defineStore('catalog', () => {
  const products = ref([]);
  
  // Добавляем параметры пагинации и фильтров (пока как имитация, т.к. API фейковое)
  const getCatalog = async (page = 1, filter = 'all') => {
    try {
      // В реальном проекте это выглядело бы так: await api.get(`/catalog?page=${page}&filter=${filter}`)
      const response = await api.get('catalog.json');
      products.value = response.data;
    } catch (error) {
      console.error('Ошибка загрузки каталога:', error);
    }
  };

  return { products, getCatalog };
});