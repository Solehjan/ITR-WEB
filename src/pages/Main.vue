<template>
  <main class="main-page">
    
    <!-- Блок 'promo' -->
    <section class="promo">
      <div class="promo__left">
        <!-- Заглушка для фото -->
        <div class="promo__img-placeholder">Картинка</div>
      </div>
      
      <div class="promo__right">
        <div class="promo__content">
          <h1 class="promo__title">
            THE BRAND <br>
            <span class="promo__subtitle">
              OF LUXERIOUS <span class="promo__highlight">FASHION</span>
            </span>
          </h1>
        </div>
      </div>
    </section>
    <section class="categories">
      
      <div class="category-item">
        <div class="category-item__content">
          <p class="category-item__subtitle">30% OFF</p>
          <h3 class="category-item__title">FOR WOMEN</h3>
        </div>
      </div>
      
      <div class="category-item">
        <div class="category-item__content">
          <p class="category-item__subtitle">HOT DEAL</p>
          <h3 class="category-item__title">FOR MEN</h3>
        </div>
      </div>
      
      <div class="category-item">
        <div class="category-item__content">
          <p class="category-item__subtitle">NEW ARRIVALS</p>
          <h3 class="category-item__title">FOR KIDS</h3>
        </div>
      </div>

      <div class="category-item category-item--large">
        <div class="category-item__content">
          <p class="category-item__subtitle">LUXIROUS & TRENDY</p>
          <h3 class="category-item__title">ACCESORIES</h3>
        </div>
      </div>

    </section>
    <section class="featured">
      <div class="featured__header">
        <h2 class="featured__title">Featured Items</h2>
        <p class="featured__text">Shop for items based on what we featured in this week</p>
      </div>

      <div class="featured__grid">
        <ProductCard 
          title="ELLERY X M'O CAPSULE" 
          desc="Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." 
          :price="52.00" 
        />
        <ProductCard 
          title="ELLERY X M'O CAPSULE" 
          desc="Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." 
          :price="52.00" 
        />
        <ProductCard 
          title="ELLERY X M'O CAPSULE" 
          desc="Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." 
          :price="52.00" 
        />
        <ProductCard 
          title="ELLERY X M'O CAPSULE" 
          desc="Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." 
          :price="52.00" 
        />
        <ProductCard 
          title="ELLERY X M'O CAPSULE" 
          desc="Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." 
          :price="52.00" 
        />
        <ProductCard 
          title="ELLERY X M'O CAPSULE" 
          desc="Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." 
          :price="52.00" 
        />
      </div>

      <div class="featured__actions">
        <AppButton>Browse All Product</AppButton>
      </div>
    </section>
    <section class="advantages">
      <div class="advantage-item">
        <div class="advantage-item__icon">🚚</div>
        <h3 class="advantage-item__title">Free Delivery</h3>
        <p class="advantage-item__text">Worldwide delivery on all. Authorit tively morph next-generation innov tion with extensive models.</p>
      </div>
      <div class="advantage-item">
        <div class="advantage-item__icon">🏷️</div>
        <h3 class="advantage-item__title">Sales & discounts</h3>
        <p class="advantage-item__text">Worldwide delivery on all. Authorit tively morph next-generation innov tion with extensive models.</p>
      </div>
      <div class="advantage-item">
        <div class="advantage-item__icon">👑</div>
        <h3 class="advantage-item__title">Quality assurance</h3>
        <p class="advantage-item__text">Worldwide delivery on all. Authorit tively morph next-generation innov tion with extensive models.</p>
      </div>
    </section>

    <section class="subscribe">
      <div class="subscribe__left">
        <div class="subscribe__avatar">👩</div>
        <p class="subscribe__quote">“Vestibulum quis porttitor dui! Quisque viverra nunc mi, a pulvinar purus condimentum“</p>
      </div>
      <div class="subscribe__right">
        <h3 class="subscribe__title">SUBSCRIBE</h3>
        <p class="subscribe__subtitle">FOR OUR NEWLETTER AND PROMOTION</p>
        <form class="subscribe__form" @submit.prevent>
          <AppInput type="email" placeholder="Enter Your Email" />
          <AppButton class="ui-button--subscribe">Subscribe</AppButton>
        </form>
      </div>
    </section>
  </main>
</template>

<script setup>
import ProductCard from '../components/ProductCard.vue';
import AppButton from '../components/UI/AppButton.vue';
import AppInput from '../components/UI/AppInput.vue';
</script>


<style lang="scss" scoped>
.promo {
  background-color: #f1e4e6; /* Светлый фон из макета */
  display: flex;
  align-items: center; /* Центрируем по вертикали */
  margin-bottom: 60px; /* Отступ снизу до следующих блоков */

  &__left {
    width: 50%;
    display: flex;
    justify-content: center; /* Ставим картинку по центру левой половины */
  }

  &__img-placeholder {
    width: 300px;
    height: 400px;
    background-color: #e0c8c9; /* Временный цвет заглушки */
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 20px;
  }

  &__right {
    width: 50%;
    padding-left: 60px; /* Отступ от центра к тексту */
  }

  &__content {
    border-left: 12px solid #f16d7f; /* Та самая розовая полоска слева */
    padding-left: 16px; /* Отступ текста от розовой полоски */
  }

  &__title {
    font-size: 48px;
    font-weight: 900;
    color: #222222;
    line-height: 1.2;
    margin: 0; /* Убираем стандартные отступы браузера */
  }

  &__subtitle {
    font-size: 32px;
    font-weight: 700;
  }

  &__highlight {
    color: #f16d7f; /* Красим слово FASHION в розовый */
  }
}
.categories {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* Создаем 3 одинаковые колонки */
  gap: 30px; /* Делаем красивые отступы между карточками */
  padding: 0 5%; /* Отступы по краям экрана, как в шапке */
  margin-bottom: 96px; /* Отступ до следующего блока */
}

.category-item {
  height: 260px;
  background-color: #211616; /* Временный темный фон вместо фото */
  display: flex;
  align-items: center; /* Центрируем текст по вертикали */
  justify-content: center; /* Центрируем текст по горизонтали */
  text-align: center;
  
  /* Модификатор для последней карточки */
  &--large {
    grid-column: 1 / -1; /* Растягиваем элемент от первой до последней линии сетки */
    height: 180px;
  }

  &__subtitle {
    color: #ffffff;
    font-size: 16px;
    margin-bottom: 10px;
  }

  &__title {
    color: #f16d7f; /* Розовый акцентный цвет */
    font-size: 24px;
    font-weight: 700;
  }
}

.featured {
  padding: 0 5%;
  margin-bottom: 96px;

  &__header {
    text-align: center;
    margin-bottom: 48px;
  }

  &__title {
    font-size: 30px;
    font-weight: 400;
    color: #222222;
    margin-bottom: 6px;
  }

  &__text {
    font-size: 14px;
    color: #9f9f9f;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr); /* 3 колонки для десктопа */
    gap: 30px;
    margin-bottom: 48px;
  }

  &__actions {
    display: flex;
    justify-content: center; /* Центрируем кнопку внизу */
  }
}
.advantages {
  background-color: #222224;
  padding: 104px 5%;
  display: flex;
  justify-content: space-between;
  gap: 30px;

  .advantage-item {
    text-align: center;
    color: #fbfbfb;
    flex: 1;

    &__icon {
      font-size: 40px;
      margin-bottom: 24px;
    }

    &__title {
      font-size: 19px;
      font-weight: 400;
      margin-bottom: 16px;
    }

    &__text {
      font-size: 13px;
      font-weight: 300;
      color: #fbfbfb;
      opacity: 0.8;
      line-height: 1.5;
    }
  }
}

.subscribe {
  background-color: #f4f4f4; /* Здесь потом будет фоновая картинка с морем */
  padding: 96px 5%;
  display: flex;
  align-items: center;
  justify-content: space-between;

  &__left {
    width: 50%;
    text-align: center;
    padding: 0 80px;
  }

  &__avatar {
    font-size: 96px;
    margin-bottom: 30px;
  }

  &__quote {
    font-size: 20px;
    font-style: italic;
    color: #222224;
  }

  &__right {
    width: 50%;
    text-align: center;
  }

  &__title {
    font-size: 24px;
    font-weight: 700;
    color: #222224;
    line-height: 1.6;
  }

  &__subtitle {
    font-size: 18px;
    font-weight: 400;
    color: #222224;
    margin-bottom: 32px;
  }

  &__form {
    display: flex;
    justify-content: center;
  }
}



/* =========================================
   АДАПТИВНОСТЬ (Медиа-запросы)
   ========================================= */

/* ПЛАНШЕТ (максимальная ширина 1599px) */
@media (max-width: 1599px) {
  .featured__grid {
    /* На планшете показываем по 2 карточки товара в ряд вместо 3 */
    grid-template-columns: repeat(2, 1fr); 
  }
  
  .advantages {
    /* Выстраиваем преимущества друг под другом */
    flex-direction: column; 
    align-items: center;
  }
  
  .subscribe {
    /* Блок подписки тоже ставим в колонку */
    flex-direction: column;
    gap: 60px;
    padding-bottom: 140px;
    
    &__left, &__right {
      width: 100%;
      padding: 0;
    }
  }
}

/* МОБИЛКА (максимальная ширина 767px) */
@media (max-width: 767px) {
  .main-page {
    min-width: 375px; /* Минимальное ограничение из задания */
  }

  .promo {
    &__left {
      display: none; /* Прячем левую часть с картинкой полностью */
    }
    &__right {
      width: 100%; /* Текст занимает всю ширину */
      padding: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 380px; 
    }
    &__title {
      font-size: 38px; /* Уменьшаем шрифт заголовка */
    }
    &__subtitle {
      font-size: 20px;
    }
  }

  .categories {
    /* Карточки категорий выстраиваются в 1 колонку */
    grid-template-columns: 1fr; 
    margin-bottom: 64px;
  }

  .featured__grid {
    /* Карточки товаров выстраиваются в 1 колонку */
    grid-template-columns: 1fr; 
  }

  .advantages {
    padding: 48px 5%; /* Уменьшаем отступы по краям */
  }

  .subscribe {
    padding: 64px 5%;
  }
}
</style>