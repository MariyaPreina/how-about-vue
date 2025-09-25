<script setup lang="ts">
import { LoginForm } from '@/modules/auth/components';
import { UiCard } from '@/shared/components/ui';
</script>

<template>
  <section class="login-view">
    <div class="login-view-left">
      <UiCard background-color="#F5F7F9" class="content-card">
        <template #content>
          <div class="img-container">
            <img src="/src/assets/vue.svg" alt="vue-logo" class="vue-logo" />
          </div>
        </template>
        <template #footer>
          <p class="footer-left-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore
          </p>
        </template>
      </UiCard>
    </div>

    <div class="login-view-right">
      <UiCard class="content-card">
        <template #content>
          <div class="form-wrapper">
            <LoginForm />
          </div>
        </template>
        <template #footer>
          <p class="footer-right-text">© 2022 ALL RIGHTS RESERVED</p>
        </template>
      </UiCard>
    </div>
  </section>
</template>

<style scoped>
.login-view {
  width: 100vw;
  height: 100vh;
  display: flex;
}

.login-view-left {
  display: flex;
  flex-direction: column;
  width: 40%;
  background-color: #f5f7f9;
}

.login-view-right {
  display: flex;
  align-items: stretch;
  justify-content: center;
  flex: 1;
  background-color: #fff;
}

.login-view-left,
.login-view-right {
  display: flex;
  flex-direction: column;
}

.img-container {
  display: flex;
  align-items: flex-start;
  width: 100%;
  height: 100%;
}

.vue-logo {
  width: 72px;
  height: auto;
  max-width: 100%;
}

.footer-left-text {
  max-width: 90%;
  font-size: 16px;
  text-align: left;
}

.footer-right-text {
  font-size: 14px;
  text-align: center;
}

.form-wrapper {
  width: 100%;
  height: 100%;
  max-width: 416px;
}

@media (max-width: 768px) {
  .login-view-left {
    display: none;
  }
}
</style>
