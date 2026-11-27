<script setup>
import { computed, ref } from 'vue';
import { formatEventDate, formatPrice } from '@/utils/date';

const props = defineProps({
  event: {
    type: Object,
    required: true,
  },
});

const imageFailed = ref(false);

const visibleCategories = computed(() => (props.event.categories ?? []).slice(0, 2));
const extraCategories = computed(() => Math.max(0, (props.event.categories?.length ?? 0) - 2));
const dateLabel = computed(() => formatEventDate(props.event.starts_at, props.event.ends_at));
const priceLabel = computed(() => formatPrice(props.event.price_from));
const priceClass = computed(() => {
  if (props.event.price_from === null || props.event.price_from === undefined) {
    return 'text-vdnh-muted';
  }

  return Number(props.event.price_from) === 0 ? 'text-emerald-600' : 'text-vdnh-red';
});
</script>

<template>
  <article class="group h-full">
    <RouterLink
      :to="{ name: 'event', params: { slug: event.slug } }"
      class="focus-ring flex h-full flex-col overflow-hidden rounded-2xl border border-vdnh-border/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-vdnh-red/30 hover:shadow-xl"
      :aria-label="`Подробнее о событии: ${event.title}`"
    >
      <div class="relative h-[215px] shrink-0 overflow-hidden bg-vdnh-bg">
        <img
          v-if="event.image_url && !imageFailed"
          :src="event.image_url"
          :alt="event.title"
          width="600"
          height="400"
          class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
          decoding="async"
          @error="imageFailed = true"
        />
        <div
          v-else
          class="flex h-full w-full items-center justify-center bg-gradient-to-br from-vdnh-red via-vdnh-red to-vdnh-red-dark"
        >
          <span class="text-3xl font-extrabold tracking-tight text-white/75">ВДНХ</span>
        </div>

        <div class="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/25 to-transparent" aria-hidden="true" />

        <div v-if="visibleCategories.length" class="absolute left-4 top-4 flex max-w-[calc(100%-2rem)] flex-wrap gap-2">
          <span
            v-for="category in visibleCategories"
            :key="category.slug"
            class="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-vdnh-red shadow-sm backdrop-blur"
          >
            {{ category.name }}
          </span>
          <span
            v-if="extraCategories > 0"
            class="rounded-full bg-vdnh-ink/75 px-3 py-1 text-[11px] font-bold text-white backdrop-blur"
          >
            +{{ extraCategories }}
          </span>
        </div>
      </div>

      <div class="flex flex-1 flex-col p-5">
        <p class="text-xs font-bold uppercase tracking-[0.06em] text-vdnh-muted">{{ dateLabel }}</p>

        <h3 class="mt-2 line-clamp-2 text-lg font-extrabold leading-snug text-vdnh-ink transition group-hover:text-vdnh-red">
          {{ event.title }}
        </h3>

        <p class="mt-3 flex items-start gap-1.5 text-sm leading-5 text-vdnh-muted">
          <svg class="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" stroke="currentColor" stroke-width="1.6" />
            <circle cx="12" cy="10" r="2.2" stroke="currentColor" stroke-width="1.6" />
          </svg>
          <span>{{ event.venue || 'ВДНХ' }}</span>
        </p>

        <div class="mt-auto flex items-center justify-between gap-3 border-t border-vdnh-border/70 pt-4">
          <span class="text-sm font-bold" :class="priceClass">{{ priceLabel }}</span>
          <span class="inline-flex items-center gap-1 text-xs font-semibold text-vdnh-muted transition group-hover:text-vdnh-red">
            Подробнее
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </RouterLink>
  </article>
</template>
