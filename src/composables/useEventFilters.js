import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

function normalizeList(value) {
  if (Array.isArray(value)) {
    return value.filter((item) => typeof item === 'string' && item !== '');
  }

  if (typeof value === 'string' && value !== '') {
    return [value];
  }

  return [];
}

function normalizeString(value) {
  return typeof value === 'string' ? value : '';
}

export function useEventFilters() {
  const route = useRoute();
  const router = useRouter();

  const selectedCategories = computed(() => normalizeList(route.query.categories));
  const dateFrom = computed(() => normalizeString(route.query.date_from));
  const dateTo = computed(() => normalizeString(route.query.date_to));
  const page = computed(() => {
    const value = Number(route.query.page);
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 1;
  });

  function pushQuery(patch) {
    const query = { ...route.query, ...patch };

    Object.entries(query).forEach(([key, value]) => {
      const isEmpty =
        value === undefined
        || value === null
        || value === ''
        || (Array.isArray(value) && value.length === 0);

      if (isEmpty) {
        delete query[key];
      }
    });

    router.push({ name: 'events', query });
  }

  function setCategories(categories) {
    pushQuery({
      categories:
        categories.length === 0
          ? undefined
          : categories.length === 1
            ? categories[0]
            : categories,
      page: undefined,
    });
  }

  function setDateRange(from, to) {
    pushQuery({
      date_from: from || undefined,
      date_to: to || undefined,
      page: undefined,
    });
  }

  function setPage(value) {
    pushQuery({ page: value > 1 ? String(value) : undefined });
  }

  function reset() {
    router.push({ name: 'events' });
  }

  return {
    selectedCategories,
    dateFrom,
    dateTo,
    page,
    setCategories,
    setDateRange,
    setPage,
    reset,
  };
}
