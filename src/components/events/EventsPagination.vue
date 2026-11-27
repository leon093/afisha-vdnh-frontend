<script setup>
import { computed } from 'vue';

const props = defineProps({
  page: {
    type: Number,
    required: true,
  },
  lastPage: {
    type: Number,
    required: true,
  },
});

const emit = defineEmits(['update']);

const items = computed(() => {
  const last = props.lastPage;
  const current = props.page;

  if (last <= 7) {
    return Array.from({ length: last }, (_, index) => index + 1);
  }

  const pages = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(last - 1, current + 1);

  if (start > 2) {
    pages.push('start-ellipsis');
  }

  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }

  if (end < last - 1) {
    pages.push('end-ellipsis');
  }

  pages.push(last);

  return pages;
});

function goTo(page) {
  if (page < 1 || page > props.lastPage || page === props.page) {
    return;
  }

  emit('update', page);
}
</script>

<template>
  <nav v-if="lastPage > 1" class="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row" aria-label="Пагинация">
    <p class="text-xs font-medium text-vdnh-muted">Страница {{ page }} из {{ lastPage }}</p>

    <div class="flex items-center gap-1.5">
      <button
        type="button"
        class="focus-ring grid h-10 w-10 place-items-center rounded-full border border-vdnh-border bg-white text-vdnh-ink transition hover:border-vdnh-red hover:text-vdnh-red disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="page <= 1"
        aria-label="Предыдущая страница"
        @click="goTo(page - 1)"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m15 6-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      <template v-for="(item, index) in items" :key="`${item}-${index}`">
        <span v-if="typeof item === 'string'" class="grid h-10 w-8 place-items-center text-sm text-vdnh-muted">…</span>
        <button
          v-else
          type="button"
          class="focus-ring grid h-10 min-w-10 place-items-center rounded-full px-3 text-sm font-bold transition"
          :class="item === page ? 'bg-vdnh-red text-white shadow-sm' : 'border border-vdnh-border bg-white text-vdnh-ink hover:border-vdnh-red hover:text-vdnh-red'"
          :aria-current="item === page ? 'page' : undefined"
          @click="goTo(item)"
        >
          {{ item }}
        </button>
      </template>

      <button
        type="button"
        class="focus-ring grid h-10 w-10 place-items-center rounded-full border border-vdnh-border bg-white text-vdnh-ink transition hover:border-vdnh-red hover:text-vdnh-red disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="page >= lastPage"
        aria-label="Следующая страница"
        @click="goTo(page + 1)"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m9 6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </div>
  </nav>
</template>
