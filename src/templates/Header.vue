<template>
  <!-- Блок 'header' -->
  <header class="header">
    
    <!-- Элемент 'header__left' -->
    <div class="header__left">
      <div class="header__logo">Brand</div>
      <div class="header__icon">Поиск</div>
    </div>

    <!-- Элемент 'header__right' -->
    <div class="header__right">
      <div class="header__icon">Меню</div>
      <div class="header__icon">Профиль</div>
      <div class="header__icon">Корзина</div>
    </div>

  </header>
</template>

<script setup>
</script>


<style lang="scss" scoped>
.header {
  background-color: #222222; /* Темный фон из макета */
  color: #ffffff;            /* Белый текст */
  padding: 20px 5%;          /* Отступы сверху/снизу и по бокам */
  
  display: flex;             /* Включаем Flexbox */
  justify-content: space-between; /* Расталкиваем левую и правую часть по краям */
  align-items: center;       /* Выравниваем всё по вертикали по центру */

  &__left, &__right {
    display: flex;           /* Внутренние элементы тоже делаем flex-контейнерами */
    align-items: center;
    gap: 20px;               /* Расстояние между логотипом и поиском (и другими иконками) */
  }

  &__logo {
    font-size: 24px;
    font-weight: bold;
    color: #f16d7f;          /* Розовый цвет бренда из макета */
  }

  &__icon {
    cursor: pointer;         /* Чтобы при наведении курсор менялся на "палец" */
  }
}
</style>