<script setup>
import BaseButton from '@/components/ui/BaseButton.vue';

defineProps({
  hasFilters: {
    type: Boolean,
    default: false,
  },
});

defineEmits(['reset']);
</script>

<template>
  <div class="rounded-3xl border border-dashed border-vdnh-border bg-white px-6 py-16 text-center">
    <div class="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-vdnh-red-soft text-vdnh-red">
      <svg class="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" stroke="currentColor" stroke-width="1.6" />
        <path d="M7.5 3.5v4M16.5 3.5v4M3.5 10h17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        <path d="M8 14h3M8 17h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
      </svg>
    </div>
    <h3 class="mt-5 text-xl font-extrabold text-vdnh-ink">Событий не найдено</h3>
    <p class="mx-auto mt-2 max-w-md text-sm leading-6 text-vdnh-muted">
      Попробуйте выбрать другие категории или изменить промежуток дат.
    </p>
    <BaseButton v-if="hasFilters" class="mt-6" variant="primary" @click="$emit('reset')">
      Сбросить фильтры
    </BaseButton>
  </div>
</template>
