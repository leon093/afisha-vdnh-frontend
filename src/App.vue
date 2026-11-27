<script setup>
import AppHeader from '@/components/layout/AppHeader.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
</script>

<template>
  <a
    href="#main"
    class="sr-only z-[100] rounded-md bg-white px-4 py-2 text-sm font-semibold text-vdnh-red focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
  >
    Перейти к содержимому
  </a>

  <AppHeader />

  <main id="main">
    <RouterView />
  </main>

  <AppFooter />
</template>
