<script setup>
const props = defineProps({
  categories: {
    type: Array,
    default: () => [],
  },
  selected: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update']);

function isSelected(slug) {
  return props.selected.includes(slug);
}

function toggle(slug) {
  const next = isSelected(slug)
    ? props.selected.filter((item) => item !== slug)
    : [...props.selected, slug];

  emit('update', next);
}

function reset() {
  emit('update', []);
}
</script>

<template>
  <div>
    <div class="flex items-end justify-between gap-4">
      <h2 class="text-xs font-bold uppercase tracking-[0.18em] text-vdnh-muted">Категории</h2>
      <button
        v-if="selected.length > 0"
        type="button"
        class="focus-ring rounded-full px-2 py-1 text-xs font-semibold text-vdnh-red transition hover:bg-vdnh-red-soft"
        @click="reset"
      >
        Сбросить
      </button>
    </div>

    <div v-if="loading" class="mt-3 flex gap-2 overflow-hidden">
      <span v-for="index in 8" :key="index" class="h-10 w-24 animate-pulse rounded-full bg-vdnh-bg" />
    </div>

    <div v-else class="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
      <button
        type="button"
        class="focus-ring shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition"
        :class="selected.length === 0 ? 'bg-vdnh-red text-white shadow-sm' : 'border border-vdnh-border bg-white text-vdnh-ink hover:border-vdnh-red hover:text-vdnh-red'"
        :aria-pressed="selected.length === 0"
        @click="reset"
      >
        Все
      </button>

      <button
        v-for="category in categories"
        :key="category.slug"
        type="button"
        class="focus-ring flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition"
        :class="isSelected(category.slug) ? 'bg-vdnh-red text-white shadow-sm' : 'border border-vdnh-border bg-white text-vdnh-ink hover:border-vdnh-red hover:text-vdnh-red'"
        :aria-pressed="isSelected(category.slug)"
        @click="toggle(category.slug)"
      >
        {{ category.name }}
        <span
          class="rounded-full px-1.5 py-0.5 text-[10px] font-bold"
          :class="isSelected(category.slug) ? 'bg-white/20 text-white' : 'bg-vdnh-bg text-vdnh-muted'"
        >
          {{ category.events_count }}
        </span>
      </button>
    </div>
  </div>
</template>
