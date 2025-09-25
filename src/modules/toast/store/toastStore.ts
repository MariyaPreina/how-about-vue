import { defineStore } from 'pinia';
import type { ToastMessage } from '../types';

export const useToastStore = defineStore('toast', {
  state: () => ({
    toast: {
      type: 'success',
      message: '',
      visible: false
    } as ToastMessage
  }),

  actions: {
    showToast(type: 'success' | 'error', message: string) {
      this.toast = {
        type,
        message,
        visible: true
      };

      setTimeout(() => {
        this.hideToast();
      }, 3000);
    },

    hideToast() {
      this.toast.visible = false;
    }
  }
});
