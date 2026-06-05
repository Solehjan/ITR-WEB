<template>
  <div class="app-layout">
    <Header />
    <router-view />
    <Footer />
  </div>
</template>

<script setup>
// Подключаем созданные файлы
import Header from './templates/Header.vue';
import Footer from './templates/Footer.vue';

</script>

<style lang="scss">
/* Базовые стили для всего сайта */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: sans-serif;
}
</style>