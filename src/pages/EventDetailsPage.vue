<script setup>
import { computed, onUnmounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { fetchEvent } from '@/api/client';
import { formatEventDateTime, formatPrice, pluralize } from '@/utils/date';

const route = useRoute();
const router = useRouter();

const event = ref(null);
const loading = ref(true);
const error = ref(null);
const imageFailed = ref(false);
let controller = null;

const categories = computed(() => event.value?.categories ?? []);
const dateLabel = computed(() => (event.value ? formatEventDateTime(event.value.starts_at, event.value.ends_at) : ''));
const priceLabel = computed(() => (event.value ? formatPrice(event.value.price_from) : ''));
const priceClass = computed(() => {
  const price = event.value?.price_from;

  if (price === null || price === undefined) {
    return 'text-vdnh-muted';
  }

  return Number(price) === 0 ? 'text-emerald-600' : 'text-vdnh-red';
});
const isNotFound = computed(() => error.value?.status === 404);
const categoryCountLabel = computed(() => pluralize(categories.value.length, ['категория', 'категории', 'категорий']));

async function loadEvent() {
  controller?.abort();

  const current = new AbortController();
  controller = current;
  loading.value = true;
  error.value = null;
  event.value = null;
  imageFailed.value = false;

  try {
    const response = await fetchEvent(route.params.slug, { signal: current.signal });
    event.value = response.data;
    document.title = `${response.data.title} — ВДНХ`;
  } catch (requestError) {
    if (requestError.name === 'AbortError') {
      return;
    }

    error.value = requestError;
  } finally {
    if (controller === current) {
      loading.value = false;
    }
  }
}

function goBack() {
  if (window.history.state?.back) {
    router.back();
    return;
  }

  router.push({ name: 'events' });
}

function handleImageError() {
  imageFailed.value = true;
}

watch(() => route.params.slug, loadEvent, { immediate: true });
onUnmounted(() => controller?.abort());
</script>

<template>
  <div v-if="loading" class="container-page py-10" aria-busy="true">
    <div class="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div class="h-[300px] animate-pulse rounded-3xl bg-vdnh-border/60 sm:h-[420px]" />
      <div class="space-y-4 py-4">
        <div class="h-5 w-32 animate-pulse rounded bg-vdnh-border/60" />
        <div class="h-10 w-full animate-pulse rounded bg-vdnh-border/60" />
        <div class="h-10 w-4/5 animate-pulse rounded bg-vdnh-border/60" />
        <div class="h-5 w-2/3 animate-pulse rounded bg-vdnh-border/50" />
        <div class="h-24 w-full animate-pulse rounded-2xl bg-vdnh-border/50" />
      </div>
    </div>
  </div>

  <section v-else-if="error" class="container-page py-16">
    <div class="mx-auto max-w-xl rounded-3xl border border-vdnh-border bg-white px-6 py-12 text-center">
      <p class="text-6xl font-extrabold text-vdnh-red">{{ isNotFound ? '404' : '!' }}</p>
      <h1 class="mt-4 text-2xl font-extrabold text-vdnh-ink">
        {{ isNotFound ? 'Событие не найдено' : 'Не удалось загрузить событие' }}
      </h1>
      <p class="mt-3 text-sm leading-6 text-vdnh-muted">
        {{ isNotFound ? 'Возможно, событие уже прошло или было снято с публикации.' : error.message }}
      </p>
      <div class="mt-7 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          class="focus-ring rounded-full bg-vdnh-red px-5 py-3 text-sm font-semibold text-white transition hover:bg-vdnh-red-dark"
          @click="loadEvent"
        >
          Повторить
        </button>
        <RouterLink
          :to="{ name: 'events' }"
          class="focus-ring rounded-full border border-vdnh-border bg-white px-5 py-3 text-sm font-semibold text-vdnh-ink transition hover:border-vdnh-red hover:text-vdnh-red"
        >
          К афише
        </RouterLink>
      </div>
    </div>
  </section>

  <section v-else-if="event">
    <div class="border-b border-vdnh-border/70 bg-white">
      <div class="container-page py-7 sm:py-9">
        <div class="flex flex-wrap items-center gap-2 text-xs font-medium text-vdnh-muted" aria-label="Хлебные крошки">
          <RouterLink :to="{ name: 'events' }" class="transition hover:text-vdnh-red">Афиша</RouterLink>
          <span aria-hidden="true">/</span>
          <span class="line-clamp-1 max-w-[60vw] text-vdnh-ink">{{ event.title }}</span>
        </div>

        <div class="mt-7 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div class="relative h-[300px] overflow-hidden rounded-3xl bg-vdnh-bg sm:h-[420px]">
            <img
              v-if="event.image_url && !imageFailed"
              :src="event.image_url"
              :alt="event.title"
              width="1200"
              height="800"
              class="h-full w-full object-cover"
              @error="handleImageError"
            />
            <div
              v-else
              class="flex h-full w-full items-center justify-center bg-gradient-to-br from-vdnh-red via-vdnh-red to-vdnh-red-dark"
            >
              <span class="text-5xl font-extrabold tracking-tight text-white/70">ВДНХ</span>
            </div>
            <div class="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/30 to-transparent" aria-hidden="true" />
          </div>

          <div class="py-1">
            <div class="flex flex-wrap gap-2">
              <span
                v-for="category in categories"
                :key="category.slug"
                class="rounded-full bg-vdnh-red-soft px-3 py-1.5 text-xs font-bold text-vdnh-red"
              >
                {{ category.name }}
              </span>
              <span v-if="!categories.length" class="rounded-full bg-vdnh-bg px-3 py-1.5 text-xs font-bold text-vdnh-muted">
                Без категории
              </span>
            </div>

            <h1 class="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-vdnh-ink sm:text-4xl">
              {{ event.title }}
            </h1>

            <dl class="mt-7 space-y-4 border-y border-vdnh-border/70 py-5">
              <div class="flex items-start gap-3">
                <svg class="mt-0.5 h-5 w-5 shrink-0 text-vdnh-red" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" stroke="currentColor" stroke-width="1.6" />
                  <path d="M7.5 3.5v4M16.5 3.5v4M3.5 10h17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                </svg>
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-[0.12em] text-vdnh-muted">Когда</dt>
                  <dd class="mt-1 text-sm font-semibold text-vdnh-ink">{{ dateLabel }}</dd>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <svg class="mt-0.5 h-5 w-5 shrink-0 text-vdnh-red" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" stroke="currentColor" stroke-width="1.6" />
                  <circle cx="12" cy="10" r="2.2" stroke="currentColor" stroke-width="1.6" />
                </svg>
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-[0.12em] text-vdnh-muted">Где</dt>
                  <dd class="mt-1 text-sm font-semibold text-vdnh-ink">{{ event.venue || 'ВДНХ' }}</dd>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <svg class="mt-0.5 h-5 w-5 shrink-0 text-vdnh-red" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 7.5h16v11H4z" stroke="currentColor" stroke-width="1.6" />
                  <path d="M4 9.5h16M8 7.5V5.8M16 7.5V5.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                  <path d="M8 14h3M8 16.5h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                </svg>
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-[0.12em] text-vdnh-muted">Билеты</dt>
                  <dd class="mt-1 text-sm font-semibold" :class="priceClass">
                    {{ priceLabel }}
                  </dd>
                </div>
              </div>
            </dl>

            <div class="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                class="focus-ring inline-flex items-center gap-2 rounded-full border border-vdnh-border bg-white px-4 py-2.5 text-sm font-semibold text-vdnh-ink transition hover:border-vdnh-red hover:text-vdnh-red"
                @click="goBack"
              >
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M19 12H5m5-5-5 5 5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                Назад к афише
              </button>
              <span class="text-xs text-vdnh-muted">{{ categoryCountLabel }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container-page grid gap-10 py-10 lg:grid-cols-[1fr_340px] lg:py-14">
      <article class="min-w-0">
        <h2 class="text-xl font-extrabold text-vdnh-ink">О событии</h2>
        <p class="mt-4 whitespace-pre-line text-base leading-8 text-vdnh-ink/80">
          {{ event.description }}
        </p>
      </article>

      <aside class="h-fit rounded-3xl border border-vdnh-border/80 bg-white p-6 shadow-sm">
        <h2 class="text-sm font-bold uppercase tracking-[0.16em] text-vdnh-muted">Информация</h2>
        <dl class="mt-5 space-y-4 text-sm">
          <div>
            <dt class="text-vdnh-muted">Начало</dt>
            <dd class="mt-1 font-semibold text-vdnh-ink">{{ dateLabel }}</dd>
          </div>
          <div>
            <dt class="text-vdnh-muted">Место</dt>
            <dd class="mt-1 font-semibold text-vdnh-ink">{{ event.venue || 'ВДНХ' }}</dd>
          </div>
          <div>
            <dt class="text-vdnh-muted">Стоимость</dt>
            <dd class="mt-1 font-semibold" :class="priceClass">
              {{ priceLabel }}
            </dd>
          </div>
        </dl>

        <a
          href="https://vdnh.ru/events"
          target="_blank"
          rel="noopener noreferrer"
          class="focus-ring mt-6 inline-flex w-full items-center justify-center rounded-full bg-vdnh-red px-5 py-3 text-sm font-semibold text-white transition hover:bg-vdnh-red-dark"
        >
          Смотреть на vdnh.ru
        </a>
      </aside>
    </div>
  </section>
</template>
