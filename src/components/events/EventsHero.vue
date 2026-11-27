<script setup>
import { computed } from 'vue';
import { pluralize } from '@/utils/date';

const props = defineProps({
  dateLabel: {
    type: String,
    required: true,
  },
  total: {
    type: Number,
    default: 0,
  },
  categoriesCount: {
    type: Number,
    default: 0,
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

const eventsLabel = computed(() => pluralize(props.total, ['событие', 'события', 'событий']));
const categoriesLabel = computed(() => pluralize(props.categoriesCount, ['категория', 'категории', 'категорий']));
</script>

<template>
  <section class="relative overflow-hidden bg-vdnh-red pb-20 pt-8 text-white sm:pb-24 sm:pt-10">
    <div
      class="pointer-events-none absolute inset-0 opacity-25"
      aria-hidden="true"
      style="background-image: radial-gradient(circle at 12% 20%, rgba(255, 255, 255, 0.7) 0, transparent 24%), radial-gradient(circle at 82% 8%, rgba(255, 255, 255, 0.5) 0, transparent 20%), radial-gradient(circle at 72% 90%, rgba(0, 0, 0, 0.25) 0, transparent 35%);"
    />
    <div
      class="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none text-[16rem] font-extrabold leading-none text-white/10 sm:text-[22rem]"
      aria-hidden="true"
    >
      ВДНХ
    </div>

    <div class="container-page relative">
      <nav class="flex items-center gap-2 text-xs font-medium text-white/60" aria-label="Хлебные крошки">
        <RouterLink :to="{ name: 'events' }" class="transition hover:text-white">Главная</RouterLink>
        <span aria-hidden="true">/</span>
        <span class="text-white/90">Афиша</span>
      </nav>

      <div class="mt-8 max-w-3xl">
        <p class="text-xs font-bold uppercase tracking-[0.22em] text-white/65">Главная выставка страны</p>
        <h1 class="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Афиша событий
          <span class="block text-white/85">на {{ dateLabel }}</span>
        </h1>
        <p class="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
          Выставки, концерты, фестивали, экскурсии и мастер-классы на ВДНХ.
          Выберите категории и даты — покажем, что происходит на выставке.
        </p>
      </div>

      <div class="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
        <div class="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
          <div v-if="loading" class="h-7 w-16 animate-pulse rounded bg-white/20" />
          <p v-else class="text-2xl font-extrabold">{{ total }}</p>
          <p class="mt-1 text-xs text-white/60">{{ eventsLabel }}</p>
        </div>
        <div class="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
          <div v-if="loading" class="h-7 w-16 animate-pulse rounded bg-white/20" />
          <p v-else class="text-2xl font-extrabold">{{ categoriesCount }}</p>
          <p class="mt-1 text-xs text-white/60">{{ categoriesLabel }}</p>
        </div>
        <div class="col-span-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm sm:col-span-1">
          <p class="text-2xl font-extrabold">ВДНХ</p>
          <p class="mt-1 text-xs text-white/60">Москва, проспект Мира</p>
        </div>
      </div>
    </div>
  </section>
</template>
