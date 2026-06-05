<template>
  <router-link to="/product" class="product-card">
    <div class="product-card__img-wrap">
      <div class="product-card__img-placeholder">Фото товара</div>
    </div>
    
    <div class="product-card__info">
      <h4 class="product-card__title">{{ title }}</h4>
      <p class="product-card__desc">{{ desc }}</p>
      <p class="product-card__price">${{ price }}</p>
    </div>
  </router-link>
</template>

<script setup>
// Определяем свойства (props), которые карточка будет принимать из главной страницы
defineProps({
  title: String,
  desc: String,
  price: Number
});
</script>

<style lang="scss" scoped>
.product-card {
  background-color: #f8f8f8;
  display: flex;
  flex-direction: column;

  &__img-wrap {
    height: 420px;
    background-color: #e9e9e9;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__img-placeholder {
    color: #888;
    font-size: 18px;
  }

  &__info {
    padding: 24px 16px;
    text-align: left;
  }

  &__title {
    font-size: 13px;
    font-weight: 900;
    margin-bottom: 12px;
    color: #222222;
  }

  &__desc {
    font-size: 14px;
    font-weight: 300;
    color: #5d5d5d;
    margin-bottom: 18px;
    line-height: 1.2;
  }

  &__price {
    font-size: 16px;
    font-weight: 700;
    color: #f16d7f;
  }
}
.product-card {
  /* ... твои предыдущие стили ... */
  text-decoration: none; /* Убираем подчеркивание */
  color: inherit; /* Наследуем цвет текста */
}
</style>