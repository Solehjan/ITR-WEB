<template>
  <main class="catalog-page">
    <section class="page-header">
      <h1 class="page-header__title">NEW ARRIVALS</h1>
      <nav class="page-header__breadcrumbs">
        <span>HOME</span> / <span>MEN</span> / <span class="active">NEW ARRIVALS</span>
      </nav>
    </section>

    <section class="catalog-grid">
      <ProductCard title="ELLERY X M'O CAPSULE" desc="Known for her sculptural takes..." :price="52.00" />
      <ProductCard title="ELLERY X M'O CAPSULE" desc="Known for her sculptural takes..." :price="52.00" />
      <ProductCard title="ELLERY X M'O CAPSULE" desc="Known for her sculptural takes..." :price="52.00" />
      <ProductCard title="ELLERY X M'O CAPSULE" desc="Known for her sculptural takes..." :price="52.00" />
      <ProductCard title="ELLERY X M'O CAPSULE" desc="Known for her sculptural takes..." :price="52.00" />
      <ProductCard title="ELLERY X M'O CAPSULE" desc="Known for her sculptural takes..." :price="52.00" />
    </section>
  </main>
</template>

<script setup>
import ProductCard from '../components/ProductCard.vue'
</script>

<style lang="scss" scoped>
.page-header {
  background-color: #f8f3f4;
  padding: 60px 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &__title {
    color: #f16d7f;
    font-size: 24px;
    font-weight: 400;
  }

  &__breadcrumbs {
    font-size: 14px;
    font-weight: 300;
    color: #636363;
    
    span { cursor: pointer; }
    .active { color: #f16d7f; font-weight: 700; }
  }
}

.catalog-grid {
  padding: 48px 5%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

/* АДАПТИВНОСТЬ ДЛЯ КАТАЛОГА */
@media (max-width: 1599px) {
  .catalog-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 767px) {
  .page-header {
    flex-direction: column;
    gap: 32px;
    justify-content: center;
  }
  .catalog-grid { grid-template-columns: 1fr; }
}
</style>