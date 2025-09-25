import { ref, computed } from 'vue';

export function useFormValidation() {
  const emailError = ref<string>('');
  const passwordError = ref<string>('');

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      emailError.value = 'Email обязателен';
      return false;
    }

    if (!emailRegex.test(email)) {
      emailError.value = 'Неверный формат email';
      return false;
    }

    emailError.value = '';
    return true;
  };

  const validatePassword = (password: string): boolean => {
    if (!password) {
      passwordError.value = 'Пароль обязателен';
      return false;
    }

    if (password.length < 8) {
      passwordError.value = 'Пароль должен содержать минимум 8 символов';
      return false;
    }

    passwordError.value = '';
    return true;
  };

  const isFormValid = computed(() => !emailError.value && !passwordError.value);

  const clearErrors = () => {
    emailError.value = '';
    passwordError.value = '';
  };

  return {
    emailError,
    passwordError,
    validateEmail,
    validatePassword,
    isFormValid,
    clearErrors
  };
}
