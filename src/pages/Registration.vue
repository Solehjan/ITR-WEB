<template>
  <main class="registration-page">
    <section class="page-header">
      <h1 class="page-header__title">REGISTRATION</h1>
    </section>

    <section class="reg-container">
      <form class="reg-form">
        <h3 class="reg-form__title">Your Name</h3>
        <input type="text" placeholder="First Name" class="reg-form__input">
        <input type="text" placeholder="Last Name" class="reg-form__input">
        
        <div class="reg-form__radio-group">
          <label><input type="radio" name="gender" value="male" checked> Male</label>
          <label><input type="radio" name="gender" value="female"> Female</label>
        </div>

        <h3 class="reg-form__title">Login details</h3>
        <input type="email" placeholder="Email" class="reg-form__input">
        <input type="password" placeholder="Password" class="reg-form__input">
        <p class="reg-form__text">Please use 8 or more characters, with at least 1 number and a mixture of uppercase and lowercase letters</p>
        
        <button class="reg-form__btn">JOIN NOW ➔</button>
      </form>

      <div class="reg-perks">
        <h3 class="reg-perks__title">LOYALTY HAS ITS PERKS</h3>
        <p class="reg-perks__text">Get in on the loyalty program where you can earn points and unlock serious perks. Starting with these as soon as you join:</p>
        <ul class="reg-perks__list">
          <li v-for="(perk, index) in perks" :key="index">✓ {{ perk }}</li>
        </ul>
      </div>
    </section>
  </main>
</template>

<script setup>
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserStore } from '../stores/userStore.js';

const userStore = useUserStore();

// Достаем массив преимуществ (perks) из стора
const { perks } = storeToRefs(userStore);

onMounted(() => {
  // Вызываем метод получения преимуществ
  userStore.getRegistrationPerks();
});
</script>


<style lang="scss" scoped>
.page-header {
  background-color: #f8f3f4;
  padding: 60px 5%;
  text-align: left;
  &__title { color: #f16d7f; font-size: 24px; font-weight: 400; }
}

.reg-container {
  padding: 64px 5%;
  display: flex;
  justify-content: space-between;
  gap: 128px;
}

.reg-form {
  flex: 1;
  display: flex;
  flex-direction: column;
  
  &__title { font-size: 16px; font-weight: 300; color: #222; margin-bottom: 20px; margin-top: 32px; &:first-child { margin-top: 0; } }
  &__input { padding: 14px 16px; border: 1px solid #eaeaea; outline: none; margin-bottom: 20px; }
  &__radio-group { display: flex; gap: 20px; margin-bottom: 32px; font-size: 11px; font-weight: 300; color: #000; label { display: flex; align-items: center; gap: 10px; cursor: pointer; } }
  &__text { font-size: 13px; font-weight: 300; color: #b1b1b1; margin-bottom: 40px; }
  &__btn { padding: 16px 28px; background: #f16d7f; color: #fff; border: none; font-size: 14px; align-self: flex-start; cursor: pointer; transition: 0.3s; &:hover { background: #e05c6e; } }
}

.reg-perks {
  flex: 1;
  font-weight: 300;
  
  &__title { font-size: 24px; color: #000; margin-bottom: 22px; font-weight: 300; }
  &__text { font-size: 24px; color: #000; margin-bottom: 22px; line-height: 1.5; }
  &__list { list-style: none; padding: 0; li { font-size: 24px; margin-bottom: 16px; color: #000; } }
}

/* Адаптив для Регистрации */
@media (max-width: 1599px) {
  .reg-container { gap: 22px; }
  .reg-perks { &__title, &__text, &__list li { font-size: 16px; } }
}

@media (max-width: 767px) {
  .reg-container { flex-direction: column; gap: 40px; padding: 40px 5%; }
}
</style>