<template>
  <main class="product-page">
    <section class="product-slider">
      <div class="product-slider__image-placeholder">Фото товара</div>
    </section>

    <section class="product-info-wrapper">
      <div class="product-info" v-if="productInfo">
        <h3 class="product-info__collection">{{ productInfo.collection }}</h3>
        <h2 class="product-info__title">{{ productInfo.title }}</h2>
        <p class="product-info__desc">{{ productInfo.desc }}</p>
        <p class="product-info__price">${{ productInfo.price }}</p>
        
        <div class="product-info__divider"></div>

        <div class="product-info__actions">
          <AppButton>Add to Cart</AppButton>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useProductStore } from '../stores/productStore.js';
import AppButton from '../components/UI/AppButton.vue'; // Не забываем оставить импорт кнопки

const productStore = useProductStore();
const { productInfo } = storeToRefs(productStore);

onMounted(() => {
  productStore.getProduct();
});
</script>

<style lang="scss" scoped>
.product-slider {
  background-color: #f7f7f7;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 50px 0;
  
  &__image-placeholder {
    width: 500px;
    height: 600px;
    background-color: #eaeaea;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #999;
  }
}

.product-info-wrapper {
  padding: 0 5%;
  display: flex;
  justify-content: center;
  margin-top: -50px; /* Наезжаем карточкой на слайдер, как в макетах */
  position: relative;
  z-index: 10;
}

.product-info {
  background-color: #ffffff;
  border: 1px solid #eaeaea;
  padding: 64px 250px;
  text-align: center;
  max-width: 1140px;

  &__collection { color: #f16d7f; font-size: 14px; font-weight: 300; margin-bottom: 12px; }
  &__title { font-size: 18px; font-weight: 300; color: #4d4d4d; margin-bottom: 48px; }
  &__desc { font-size: 14px; font-weight: 300; color: #5e5e5e; line-height: 1.5; margin-bottom: 32px; }
  &__price { font-size: 24px; font-weight: 300; color: #ef5b70; margin-bottom: 64px; }
  
  &__divider { height: 1px; background-color: #eaeaea; margin-bottom: 64px; }
  &__actions { display: flex; justify-content: center; }
}

/* АДАПТИВНОСТЬ ДЛЯ ТОВАРА */
@media (max-width: 1599px) {
  .product-info { padding: 64px 100px; }
}

@media (max-width: 767px) {
  .product-slider__image-placeholder { width: 100%; height: 400px; }
  .product-info { padding: 64px 24px; margin-top: 0; border: none; }
}
</style>