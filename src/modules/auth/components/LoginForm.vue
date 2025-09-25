<script setup lang="ts">
import { reactive, ref } from 'vue';
import { UiInput, UiButton } from '@/shared/components/ui';
import RawIcon from '@/shared/components/RawIcon.vue';
import { useFormValidation } from '@/modules/auth/composables';
import { useAuthStore } from '@/modules/auth/store/authStore.ts';
import { useToastStore } from '@/modules/toast/store/toastStore.ts';
import type { LoginCredentials } from '@/modules/auth/types';

const authStore = useAuthStore();
const toastStore = useToastStore();

const {
  emailError,
  passwordError,
  validateEmail,
  validatePassword,
  clearErrors
} = useFormValidation();

const formData = reactive<LoginCredentials>({
  email: '',
  password: ''
});
const showPassword = ref(false);

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const handleSubmit = async () => {
  const isEmailValid = validateEmail(formData.email);
  const isPasswordValid = validatePassword(formData.password);

  if (!isEmailValid || !isPasswordValid) {
    return;
  }

  const result = await authStore.login(formData);

  if (result.success) {
    toastStore.showToast('success', result.message);
    clearForm();
  } else {
    toastStore.showToast('error', result.message);
  }
};

const clearForm = () => {
  formData.email = '';
  formData.password = '';
  clearErrors();
};
</script>

<template>
  <div class="login-form">
    <div class="login-header">
      <h1 class="login-title">Welcome back!</h1>
      <p class="login-subtitle">Lorem ipsum dolor sit amet, consectetur</p>
    </div>

    <form @submit.prevent="handleSubmit" class="login-form-content">
      <UiInput
        v-model="formData.email"
        type="text"
        placeholder="you@example.com"
        label="email"
        hide-label
        :error="emailError"
        :disabled="authStore.loading"
      >
        <template #prefix>
          <RawIcon name="email" color="#818E9C" width="24px" height="24px" />
        </template>
      </UiInput>
      <UiInput
        v-model="formData.password"
        :type="showPassword ? 'text' : 'password'"
        placeholder="At least 8 characters"
        label="password"
        hide-label
        :error="passwordError"
        :disabled="authStore.loading"
      >
        <template #prefix>
          <RawIcon name="password" color="#818E9C" width="24px" height="24px" />
        </template>
        <template #suffix>
          <button
            type="button"
            @click="togglePasswordVisibility"
            class="button-toggle"
          >
            <RawIcon
              :name="showPassword ? 'eye-hide' : 'eye-show'"
              color="#818E9C"
              width="24px"
              height="24px"
            />
          </button>
        </template>
      </UiInput>

      <div class="forgot-password">
        <UiButton variant="text">Forgot password?</UiButton>
      </div>

      <UiButton type="submit" full-width :loading="authStore.loading"
        >Login</UiButton
      >
    </form>

    <div class="divider">
      <span class="divider-text">or</span>
    </div>

    <div class="social-media-login">
      <UiButton variant="secondary" class="social-button">
        <img
          src="/src/assets/social-google.svg"
          alt="Google"
          class="social-icon"
        />
        Google
      </UiButton>
      <UiButton variant="secondary" class="social-button">
        <img
          src="/src/assets/social-yandex.svg"
          alt="Yandex"
          class="social-icon"
        />
        Yandex
      </UiButton>
    </div>

    <div class="sign-up">
      <p class="sign-up-text">
        Don't you have an account? <a href="/" class="sign-up-link">Sign Up</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.login-form {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 100%;
}

.login-title {
  margin-bottom: 20px;
  font-size: 28px;
  font-weight: 600;
  color: #101213;
}

.login-subtitle {
  font-size: 18px;
  color: #969899;
}

.login-form-content {
  margin-top: 40px;
}

.button-toggle {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: opacity 0.25s ease;
}

.button-toggle:hover {
  opacity: 0.7;
}

.button-toggle:focus,
.button-toggle:focus-visible {
  outline: none;
}

.forgot-password {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 24px;
}

.divider {
  width: 100%;
  position: relative;
  margin: 42px 0;
  text-align: center;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #f5f5f5;
}

.divider-text {
  background: white;
  color: #969899;
  padding: 0 16px;
  font-size: 14px;
  position: relative;
}

.social-media-login {
  display: flex;
  gap: 16px;
  width: 100%;
}

.social-button {
  flex: 1;
}

.social-icon {
  width: 24px;
  height: 24px;
  margin-right: 8px;
}

.sign-up {
  margin-top: 44px;
  text-align: center;
}

.sign-up-text {
  font-size: 16px;
  color: #969899;
}

.sign-up-link {
  color: #157afe;
  transition: opacity 0.2s ease;
}

.sign-up-link:hover {
  opacity: 0.8;
}
</style>
