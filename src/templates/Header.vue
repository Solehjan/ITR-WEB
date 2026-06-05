<template>
  <header class="header">
    <div class="header__left">
      <router-link to="/" class="header__logo">Brand</router-link>
      <div class="header__icon">Поиск</div>
    </div>

    <div class="header__right">
      <router-link to="/catalog" class="header__link">Каталог</router-link>
      <div class="header__icon">Меню</div>
      <router-link to="/registration" class="header__link">Профиль</router-link>
      <router-link to="/cart" class="header__link">Корзина</router-link>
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
.header__logo, .header__link {
  text-decoration: none;
  color: #f16d7f;
}

.header__link {
  color: #ffffff; /* Делаем ссылку на каталог белой */
  font-weight: bold;
}
</style>