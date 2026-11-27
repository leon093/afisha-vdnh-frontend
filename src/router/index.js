import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'events',
      component: () => import('@/pages/EventsPage.vue'),
      meta: { title: 'Афиша событий' },
    },
    {
      path: '/events/:slug',
      name: 'event',
      component: () => import('@/pages/EventDetailsPage.vue'),
      meta: { title: 'Событие' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/pages/NotFoundPage.vue'),
      meta: { title: 'Страница не найдена' },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }

    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' };
    }

    // Filters and pagination on the same screen manage scrolling themselves.
    if (to.name === from.name && to.name === 'events') {
      return false;
    }

    return { top: 0 };
  },
});

router.afterEach((to) => {
  const title = to.meta.title || 'Афиша событий';
  document.title = `${title} — ВДНХ`;
});

export default router;
