<template>
  <Transition name="toast">
    <div
      v-if="toastStore.toast.visible"
      :class="['toast', toastStore.toast.type]"
    >
      <div class="toast-content">
        <RawIcon
          :name="toastStore.toast.type === 'success' ? 'check' : 'close'"
          :color="iconColor"
          class="toast-icon"
        />
        <span class="toast-message">{{ toastStore.toast.message }}</span>
      </div>
      <button @click="toastStore.hideToast()" class="toast-close">
        <RawIcon name="close" color="currentColor" />
      </button>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useToastStore } from '../store/toastStore';
import RawIcon from '@/shared/components/RawIcon.vue';

const toastStore = useToastStore();

const iconColor = computed(() =>
  toastStore.toast.type === 'success' ? '#10B981' : '#EF4444'
);
</script>

<style scoped>
.toast {
  position: fixed;
  top: 20px;
  right: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-width: 300px;
  z-index: 1000;
}

.toast.success {
  border-left: 4px solid #10b981;
}

.toast.error {
  border-left: 4px solid #ef4444;
}

.toast-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.toast-icon {
  width: 20px;
  height: 20px;
}

.toast-message {
  font-weight: 500;
  color: #374151;
}

.toast-close {
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  outline: none;
}

.toast-close:hover {
  color: #374151;
}

.toast-enter-active {
  transition: all 0.3s ease;
}

.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.toast-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>
