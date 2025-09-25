<script setup lang="ts">
export interface UiCardProps {
  backgroundColor?: string;
}

const { backgroundColor = '#fff' } = defineProps<UiCardProps>();
</script>

<template>
  <div class="ui-card">
    <div v-if="$slots.content" class="ui-card__content">
      <slot name="content" />
    </div>

    <div v-if="$slots.footer" class="ui-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.ui-card {
  --card-background: v-bind(backgroundColor);

  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 100vh;
  padding: 48px;
  background-color: var(--card-background, #fff);
}

.ui-card__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.ui-card__footer {
  margin-top: 15px;
  color: #969899;
}

@media (max-width: 768px) {
  .ui-card {
    padding: 20px;
  }
}
</style>
