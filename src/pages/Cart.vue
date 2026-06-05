<script setup>
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia'; // Позволяет доставать переменные из стора без потери реактивности
import { useCartStore } from '../stores/cartStore.js'; // Подключаем стор

// Инициализируем стор
const cartStore = useCartStore();

// Достаем массив товаров из стора
const { cartItems } = storeToRefs(cartStore);

// При загрузке компонента вызываем метод из стора
onMounted(() => {
  cartStore.getCart();
});
</script>

<template>
  <main class="cart-page">
    <section class="page-header">
      <h1 class="page-header__title">SHOPPING CART</h1>
    </section>

    <section class="cart-container">
      <div class="cart-items">
        
        <div class="cart-item" v-for="item in cartItems" :key="item.id">
          <div class="cart-item__img-placeholder">Фото</div>
          <div class="cart-item__info">
            <h3 class="cart-item__title">{{ item.title }}</h3>
            <p>Price: <span class="cart-item__highlight">${{ item.price }}</span></p>
            <p>Color: {{ item.color }}</p>
            <p>Size: {{ item.size }}</p>
            <p>Quantity: <input type="number" :value="item.qty" class="cart-item__qty"></p>
          </div>
          <button class="cart-item__remove" @click="cartStore.removeCartItem(item.id)">✖</button>
        </div>
        <div class="cart-actions">
          <button class="cart-actions__btn">CLEAR SHOPPING CART</button>
          <button class="cart-actions__btn">CONTINUE SHOPPING</button>
        </div>
      </div>

      <div class="cart-checkout">
        <form class="checkout-form" @submit.prevent>
          <h3 class="checkout-form__title">SHIPPING ADRESS</h3>
          <input type="text" placeholder="City" class="checkout-form__input">
          <input type="text" placeholder="State" class="checkout-form__input">
          <input type="text" placeholder="Zip" class="checkout-form__input">
          <button class="checkout-form__btn">GET A QUOTE</button>
        </form>

        <div class="checkout-total">
          <p class="checkout-total__sub">SUB TOTAL: $900</p>
          <h3 class="checkout-total__grand">GRAND TOTAL: <span class="cart-item__highlight">$900</span></h3>
          <div class="checkout-total__divider"></div>
          <button class="checkout-total__btn">PROCEED TO CHECKOUT</button>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
/* Твои стили остаются абсолютно без изменений, я их не трогал */
.page-header {
  background-color: #f8f3f4;
  padding: 60px 5%;
  text-align: left;
  &__title { color: #f16d7f; font-size: 24px; font-weight: 400; }
}

.cart-container {
  padding: 96px 5%;
  display: flex;
  justify-content: space-between;
  gap: 120px;
}

.cart-items {
  flex: 1;
}

.cart-item {
  display: flex;
  background: #fff;
  box-shadow: 17px 19px 24px rgba(0, 0, 0, 0.13);
  margin-bottom: 40px;
  position: relative;
  
  &__img-placeholder {
    width: 262px;
    height: 306px;
    background-color: #eaeaea;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #999;
  }
  
  &__info {
    padding: 22px 30px;
    h3 { font-size: 24px; color: #222; margin-bottom: 42px; font-weight: 400; width: 200px; }
    p { font-size: 22px; color: #575757; margin-bottom: 6px; }
  }
  
  &__highlight { color: #f16d7f; }
  &__qty { width: 44px; margin-left: 24px; border: 1px solid #eaeaea; text-align: center; font-size: 18px; }
  &__remove { position: absolute; top: 28px; right: 22px; background: none; border: none; font-size: 18px; cursor: pointer; }
}

.cart-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 72px;
  
  &__btn {
    padding: 16px 40px;
    background: #fff;
    border: 1px solid #eaeaea;
    font-size: 14px;
    font-weight: 300;
    cursor: pointer;
    transition: 0.3s;
    &:hover { background: #f16d7f; color: #fff; border-color: #f16d7f; }
  }
}

.cart-checkout {
  width: 360px;
  display: flex;
  flex-direction: column;
  gap: 58px;
}

.checkout-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  &__title { font-size: 16px; font-weight: 300; color: #222; }
  &__input { padding: 12px 16px; border: 1px solid #eaeaea; outline: none; }
  &__btn { padding: 10px 14px; background: #fff; border: 1px solid #eaeaea; font-size: 11px; align-self: flex-start; cursor: pointer; }
}

.checkout-total {
  background: #f5f3f3;
  padding: 40px 44px;
  text-align: right;
  &__sub { font-size: 11px; color: #4a4a4a; margin-bottom: 12px; }
  &__grand { font-size: 16px; color: #222; font-weight: 300; margin-bottom: 20px; }
  &__divider { height: 1px; background: #e2e2e2; margin-bottom: 16px; }
  &__btn { width: 100%; padding: 16px; background: #f16d7f; color: #fff; border: none; font-weight: 300; cursor: pointer; }
}

@media (max-width: 1599px) {
  .cart-container { flex-direction: column; gap: 64px; }
  .cart-checkout { width: 100%; flex-direction: row; justify-content: space-between; }
  .checkout-form { width: 45%; }
  .checkout-total { width: 45%; height: fit-content; }
}

@media (max-width: 767px) {
  .cart-container { padding: 40px 5%; }
  .cart-item {
    &__img-placeholder { width: 144px; height: 188px; }
    &__info { padding: 14px; h3 { font-size: 16px; margin-bottom: 26px; width: auto; } p { font-size: 14px; } }
    &__remove { font-size: 12px; top: 14px; right: 12px; }
    &__qty { width: 30px; margin-left: 10px; font-size: 14px; }
  }
  .cart-actions { margin-top: 30px; gap: 10px; &__btn { padding: 10px; font-size: 12px; text-align: center; } }
  .cart-checkout { flex-direction: column; gap: 48px; }
  .checkout-form, .checkout-total { width: 100%; }
}
</style>