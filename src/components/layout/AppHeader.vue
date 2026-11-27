<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const menuOpen = ref(false);
const desktopMedia = window.matchMedia('(min-width: 1024px)');

function closeOnDesktop(event) {
  if (event.matches) {
    menuOpen.value = false;
  }
}

function closeOnEscape(event) {
  if (event.key === 'Escape') {
    menuOpen.value = false;
  }
}

const navigation = [
  { label: 'Афиша', to: { name: 'events' }, internal: true },
  { label: 'Места', href: 'https://vdnh.ru/places/', external: true },
  { label: 'О ВДНХ', href: 'https://vdnh.ru/about/', external: true },
  { label: 'Контакты', href: 'https://vdnh.ru/contacts/', external: true },
];

function isActive(item) {
  if (!item.internal) {
    return false;
  }

  if (item.to.name === 'events') {
    return route.name === 'events' || route.name === 'event';
  }

  return route.name === item.to.name;
}

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
  },
);

watch(menuOpen, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

onMounted(() => {
  desktopMedia.addEventListener('change', closeOnDesktop);
  document.addEventListener('keydown', closeOnEscape);
});

onUnmounted(() => {
  desktopMedia.removeEventListener('change', closeOnDesktop);
  document.removeEventListener('keydown', closeOnEscape);
  document.body.style.overflow = '';
});
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-vdnh-border/70 bg-white/95 backdrop-blur">
    <div class="container-page flex h-20 items-center justify-between gap-6">
      <RouterLink
        :to="{ name: 'events' }"
        class="focus-ring flex shrink-0 items-center gap-3 rounded-xl"
        aria-label="ВДНХ — на главную"
      >
        <span class="grid h-11 w-11 place-items-center rounded-xl bg-vdnh-red text-lg font-extrabold text-white">
          В
        </span>
        <span class="hidden sm:block">
          <span class="block text-xl font-extrabold tracking-tight text-vdnh-ink">ВДНХ</span>
          <span class="block text-[10px] font-semibold uppercase tracking-[0.18em] text-vdnh-muted">
            Выставка достижений
          </span>
        </span>
      </RouterLink>

      <nav class="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
        <template v-for="item in navigation" :key="item.label">
          <RouterLink
            v-if="item.internal"
            :to="item.to"
            class="focus-ring relative rounded-md py-2 text-sm font-semibold transition"
            :class="isActive(item) ? 'text-vdnh-red' : 'text-vdnh-ink hover:text-vdnh-red'"
          >
            {{ item.label }}
            <span
              v-if="isActive(item)"
              class="absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full bg-vdnh-red"
            />
          </RouterLink>
          <a
            v-else
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
            class="focus-ring rounded-md py-2 text-sm font-semibold text-vdnh-ink transition hover:text-vdnh-red"
          >
            {{ item.label }}
          </a>
        </template>
      </nav>

      <div class="flex items-center gap-3">
        <a
          href="https://vdnh.ru/events"
          target="_blank"
          rel="noopener noreferrer"
          class="focus-ring hidden rounded-full bg-vdnh-red px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-vdnh-red-dark sm:inline-flex"
        >
          Купить билет
        </a>

        <button
          type="button"
          class="focus-ring grid h-11 w-11 place-items-center rounded-xl border border-vdnh-border bg-white text-vdnh-ink transition hover:border-vdnh-red hover:text-vdnh-red lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'"
          @click="menuOpen = !menuOpen"
        >
          <svg v-if="!menuOpen" class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          <svg v-else class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="menuOpen"
        id="mobile-menu"
        class="absolute inset-x-0 top-full border-b border-vdnh-border bg-white shadow-xl lg:hidden"
      >
        <nav class="container-page flex flex-col py-4" aria-label="Мобильная навигация">
          <template v-for="item in navigation" :key="item.label">
            <RouterLink
              v-if="item.internal"
              :to="item.to"
              class="rounded-xl px-4 py-3 text-base font-semibold text-vdnh-ink hover:bg-vdnh-red-soft hover:text-vdnh-red"
            >
              {{ item.label }}
            </RouterLink>
            <a
              v-else
              :href="item.href"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-xl px-4 py-3 text-base font-semibold text-vdnh-ink hover:bg-vdnh-red-soft hover:text-vdnh-red"
            >
              {{ item.label }}
            </a>
          </template>
          <a
            href="https://vdnh.ru/events"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-3 rounded-xl bg-vdnh-red px-4 py-3 text-center text-base font-semibold text-white"
          >
            Купить билет
          </a>
        </nav>
      </div>
    </transition>
  </header>
</template>
