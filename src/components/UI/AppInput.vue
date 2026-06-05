<template>
  <input class="ui-input" :type="type" :placeholder="placeholder">
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  }
});
</script>

<style lang="scss" scoped>
.ui-input {
  padding: 14px 22px;
  border: none;
  background-color: #e1e1e1;
  border-radius: 20px 0 0 20px; /* Закругляем только левые углы */
  font-size: 14px;
  color: #222224;
  outline: none;

  &::placeholder {
    color: #222224;
    opacity: 0.6;
  }
}
</style>