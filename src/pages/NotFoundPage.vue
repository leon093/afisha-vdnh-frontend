<template>
  <section class="container-page py-20 text-center">
    <p class="text-8xl font-extrabold tracking-tight text-vdnh-red">404</p>
    <h1 class="mt-4 text-3xl font-extrabold text-vdnh-ink">Такой страницы нет</h1>
    <p class="mx-auto mt-3 max-w-md text-sm leading-6 text-vdnh-muted">
      Возможно, ссылка устарела или адрес набран с ошибкой.
      Вернитесь к афише — там точно что-то происходит.
    </p>
    <RouterLink
      :to="{ name: 'events' }"
      class="focus-ring mt-8 inline-flex rounded-full bg-vdnh-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-vdnh-red-dark"
    >
      Перейти к афише
    </RouterLink>
  </section>
</template>
