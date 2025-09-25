<script setup lang="ts">
import { computed } from 'vue';

export interface UiInputProps {
  modelValue: string;
  label: string;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  hideLabel?: boolean;
}

const {
  modelValue,
  type = 'text',
  placeholder,
  disabled = false,
  error,
  label,
  hideLabel = false
} = defineProps<UiInputProps>();

export type UiInputEmits = {
  'update:modelValue': [value: string];
};

const emit = defineEmits<UiInputEmits>();

const updateValue = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};

const wrapperClasses = computed(() => ({
  'ui-input-wrapper': true,
  'ui-input-wrapper--error': !!error,
  'ui-input-wrapper--disabled': disabled
}));

const inputClasses = computed(() => ({
  'ui-input': true,
  'ui-input--error': !!error,
  'ui-input--disabled': disabled
}));

const labelClasses = computed(() => ({
  'ui-input-label': true,
  'ui-input-label--hidden': hideLabel
}));
</script>

<template>
  <div class="ui-input-container">
    <label :for="label" :class="labelClasses">
      {{ label }}
    </label>

    <div :class="wrapperClasses">
      <div v-if="$slots.prefix" class="ui-input-prefix">
        <slot name="prefix" />
      </div>

      <input
        :id="label"
        :value="modelValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="inputClasses"
        @input="updateValue"
      />

      <div v-if="$slots.suffix" class="ui-input-suffix">
        <slot name="suffix" />
      </div>
    </div>

    <span v-if="error" class="ui-input-error">{{ error }}</span>
  </div>
</template>

<style scoped>
.ui-input-container {
  display: flex;
  flex-direction: column;
  padding-bottom: 16px;
}

.ui-input-label {
  font-size: 12px;
  font-weight: 500;
  color: #333;
  margin-bottom: 5px;
}

.ui-input-label--hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.ui-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  padding: 16px;
  border-radius: 10px;
  background-color: #f5f7f9;
  border: 1px solid #f5f7f9;
  overflow: hidden;
  transition: border-color 0.2s ease;
}

.ui-input-wrapper--error {
  border-color: #ef4444;
}

.ui-input-wrapper--disabled {
  pointer-events: none;
  opacity: 0.6;
}

.ui-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: #101213;
  font-size: 16px;
}

.ui-input::placeholder {
  color: #969899;
}

.ui-input:disabled {
  pointer-events: none;
}

.ui-input-error {
  font-size: 12px;
  color: #ef4444;
}

.ui-input-prefix,
.ui-input-suffix {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ui-input-prefix {
  margin-right: 19px;
}

.ui-input-suffix {
  margin-left: 19px;
}
</style>
