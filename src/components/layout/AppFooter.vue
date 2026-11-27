<script setup>
const year = new Date().getFullYear();

const columns = [
  {
    title: 'Афиша',
    links: [
      { label: 'Все события', href: '/' },
      { label: 'Выставки', href: '/?categories=vystavki' },
      { label: 'Концерты', href: '/?categories=koncerty' },
      { label: 'Фестивали', href: '/?categories=festivali' },
    ],
  },
  {
    title: 'ВДНХ',
    links: [
      { label: 'О выставке', href: 'https://vdnh.ru/about/', external: true },
      { label: 'Места и павильоны', href: 'https://vdnh.ru/places/', external: true },
      { label: 'Как добраться', href: 'https://vdnh.ru/contacts/', external: true },
    ],
  },
  {
    title: 'Посетителям',
    links: [
      { label: 'Купить билет', href: 'https://vdnh.ru/events', external: true },
      { label: 'Часы работы', href: 'https://vdnh.ru/contacts/', external: true },
      { label: 'Контакты', href: 'https://vdnh.ru/contacts/', external: true },
    ],
  },
];
</script>

<template>
  <footer class="mt-auto bg-vdnh-ink text-white">
    <div class="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div>
        <RouterLink :to="{ name: 'events' }" class="inline-flex items-center gap-3">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-vdnh-red text-lg font-extrabold text-white">
            В
          </span>
          <span>
            <span class="block text-xl font-extrabold">ВДНХ</span>
            <span class="block text-[10px] uppercase tracking-[0.18em] text-white/50">Выставка достижений</span>
          </span>
        </RouterLink>
        <p class="mt-5 max-w-xs text-sm leading-6 text-white/60">
          Главная выставка страны: события, культура, архитектура и пространство для всей семьи.
        </p>
      </div>

      <div v-for="column in columns" :key="column.title">
        <h2 class="text-sm font-bold uppercase tracking-[0.16em] text-white/80">{{ column.title }}</h2>
        <ul class="mt-4 space-y-2.5">
          <li v-for="link in column.links" :key="link.label">
            <a
              v-if="link.external"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm text-white/60 transition hover:text-white"
            >
              {{ link.label }}
            </a>
            <RouterLink
              v-else
              :to="link.href"
              class="text-sm text-white/60 transition hover:text-white"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="container-page flex flex-col gap-3 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} ВДНХ. Афиша событий.</p>
        <p>
          Демонстрационный проект.
          <a href="https://vdnh.ru/" target="_blank" rel="noopener noreferrer" class="underline decoration-white/20 underline-offset-4 hover:text-white">
            vdnh.ru
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>
