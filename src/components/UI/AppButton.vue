<template>
  <button class="ui-button">
    <slot></slot>
  </button>
</template>

<style lang="scss" scoped>
.ui-button {
  padding: 14px 38px;
  border: 1px solid #f16d7f;
  background-color: transparent;
  color: #f16d7f;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  justify-content: center;
  align-items: center;

  &:hover {
    background-color: #f16d7f;
    color: #ffffff;
  }

  /* Модификатор для кнопки подписки (добавим класс .ui-button--subscribe при вызове) */
  &--subscribe {
    background-color: #f16d7f;
    color: #ffffff;
    border-radius: 0 20px 20px 0; /* Закругляем правые углы */
    padding: 14px 20px;
    font-size: 14px;

    &:hover {
      background-color: #e05c6e;
    }
  }
}
</style>