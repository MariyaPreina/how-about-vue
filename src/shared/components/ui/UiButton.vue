<script setup lang="ts">
import { computed } from 'vue';

export interface UiButtonProps {
  variant?: 'primary' | 'secondary' | 'text';
  type?: 'button' | 'submit';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

const {
  variant = 'primary',
  type = 'button',
  loading = false,
  disabled = false,
  fullWidth = false
} = defineProps<UiButtonProps>();

const buttonClasses = computed(() => ({
  'ui-button': true,
  [`ui-button--${variant}`]: true,
  'ui-button--full-width': fullWidth,
  'ui-button--loading': loading,
  'ui-button--disabled': disabled || loading
}));
</script>

<template>
  <button :type="type" :disabled="disabled || loading" :class="buttonClasses">
    <span v-if="loading" class="ui-button__spinner"></span>
    <span class="ui-button__content">
      <slot />
    </span>
  </button>
</template>

<style scoped>
.ui-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  border: none;
  border-radius: 10px;
  font-family: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  outline: none;
  font-size: 16px;
}

.ui-button__spinner {
  width: 16px;
  height: 16px;
  margin-right: 10px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.ui-button--primary {
  background: #157afe;
  color: white;
  border: 1px solid #157afe;
}

.ui-button--primary:hover:not(.ui-button--disabled) {
  opacity: 0.8;
}

.ui-button--primary:active:not(.ui-button--disabled) {
  opacity: 1;
}

.ui-button--secondary {
  background: #fff;
  color: #000;
  border: 1px solid #f5f5f5;
}

.ui-button--secondary:hover:not(.ui-button--disabled) {
  background: #f5f5f5;
}

.ui-button--text {
  padding: 0;
  background: none;
  color: #157afe;
  border: none;
}

.ui-button--text:hover:not(.ui-button--disabled) {
  text-decoration: underline;
}

.ui-button--disabled {
  opacity: 0.6;
  pointer-events: none;
}

.ui-button--full-width {
  width: 100%;
}

.ui-button--loading {
  pointer-events: none;
}

.ui-button__content {
  display: flex;
  align-items: center;
}
</style>
