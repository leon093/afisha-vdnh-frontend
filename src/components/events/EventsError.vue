<script setup>
import { computed } from 'vue';
import BaseButton from '@/components/ui/BaseButton.vue';

const props = defineProps({
  error: {
    type: Object,
    default: null,
  },
});

defineEmits(['retry']);

const message = computed(
  () => props.error?.message || 'Не удалось загрузить афишу. Попробуйте ещё раз.',
);
</script>

<template>
  <div role="alert" class="rounded-3xl border border-vdnh-red/20 bg-vdnh-red-soft px-6 py-10 text-center">
    <div class="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-vdnh-red shadow-sm">
      <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7" />
        <path d="M12 7.5v5M12 16.5h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
    </div>
    <h3 class="mt-4 text-lg font-extrabold text-vdnh-ink">Не получилось загрузить события</h3>
    <p class="mx-auto mt-2 max-w-md text-sm leading-6 text-vdnh-muted">{{ message }}</p>
    <BaseButton class="mt-6" variant="primary" @click="$emit('retry')">Повторить</BaseButton>
  </div>
</template>
