<script setup>
import { computed, nextTick, onMounted, watch } from 'vue';
import EventsHero from '@/components/events/EventsHero.vue';
import CategoryTabs from '@/components/events/CategoryTabs.vue';
import DateFilters from '@/components/events/DateFilters.vue';
import EventsGrid from '@/components/events/EventsGrid.vue';
import EventsEmpty from '@/components/events/EventsEmpty.vue';
import EventsError from '@/components/events/EventsError.vue';
import EventsPagination from '@/components/events/EventsPagination.vue';
import { useEvents } from '@/composables/useEvents';
import { useCategories } from '@/composables/useCategories';
import { useEventFilters } from '@/composables/useEventFilters';
import { useNow } from '@/composables/useNow';
import { formatTodayLong, pluralize } from '@/utils/date';

const PER_PAGE = 12;

const { events, meta, loading, error, load } = useEvents();
const {
  categories,
  loading: categoriesLoading,
  error: categoriesError,
  load: loadCategories,
} = useCategories();
const {
  selectedCategories,
  dateFrom,
  dateTo,
  page,
  setCategories,
  setDateRange,
  setPage,
  reset,
} = useEventFilters();
const now = useNow();

const todayLabel = computed(() => formatTodayLong(now.value));
const total = computed(() => meta.value?.total ?? 0);
const lastPage = computed(() => meta.value?.last_page ?? 1);
const eventsLabel = computed(() => pluralize(total.value, ['событие', 'события', 'событий']));
const hasFilters = computed(
  () => selectedCategories.value.length > 0 || Boolean(dateFrom.value || dateTo.value),
);

async function fetchEventsPage() {
  await load({
    categories: selectedCategories.value,
    dateFrom: dateFrom.value,
    dateTo: dateTo.value,
    page: page.value,
    perPage: PER_PAGE,
  });

  if (meta.value && meta.value.last_page > 0 && page.value > meta.value.last_page) {
    setPage(meta.value.last_page);
  }
}

function scrollToEvents() {
  nextTick(() => {
    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function handleCategoriesChange(nextCategories) {
  setCategories(nextCategories);
  scrollToEvents();
}

function handleDateUpdate({ from, to }) {
  setDateRange(from, to);
  scrollToEvents();
}

function handleDateReset() {
  setDateRange('', '');
  scrollToEvents();
}

function handlePageChange(nextPage) {
  setPage(nextPage);
  scrollToEvents();
}

function handleReset() {
  reset();
  scrollToEvents();
}

watch(
  [() => selectedCategories.value.join('|'), dateFrom, dateTo, page],
  fetchEventsPage,
  { immediate: true },
);

onMounted(loadCategories);
</script>

<template>
  <EventsHero
    :date-label="todayLabel"
    :total="total"
    :categories-count="categories.length"
    :loading="loading"
  />

  <section class="container-page relative z-10 -mt-10 pb-16 sm:-mt-12">
    <div class="rounded-3xl border border-vdnh-border/80 bg-white p-5 shadow-xl shadow-vdnh-ink/5 sm:p-6">
      <div
        v-if="categoriesError"
        class="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-vdnh-red-soft px-4 py-3 text-sm text-vdnh-ink"
      >
        <span>Не удалось загрузить категории.</span>
        <button
          type="button"
          class="focus-ring rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-vdnh-red"
          @click="loadCategories"
        >
          Повторить
        </button>
      </div>

      <CategoryTabs
        :categories="categories"
        :selected="selectedCategories"
        :loading="categoriesLoading"
        @update="handleCategoriesChange"
      />

      <DateFilters
        :date-from="dateFrom"
        :date-to="dateTo"
        :now="now"
        @update="handleDateUpdate"
        @reset-dates="handleDateReset"
      />
    </div>

    <div id="events" class="scroll-mt-28 pt-10" :aria-busy="loading">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-vdnh-red">Подборка</p>
          <h2 class="mt-1 text-2xl font-extrabold tracking-tight text-vdnh-ink sm:text-3xl">
            Ближайшие события
          </h2>
        </div>
        <p v-if="!loading && !error" class="text-sm font-medium text-vdnh-muted">
          Найдено {{ total }} {{ eventsLabel }}
        </p>
      </div>

      <div class="mt-6">
        <EventsError v-if="error" :error="error" @retry="fetchEventsPage" />

        <EventsEmpty
          v-else-if="!loading && events.length === 0"
          :has-filters="hasFilters"
          @reset="handleReset"
        />

        <EventsGrid v-else :events="events" :loading="loading" />

        <EventsPagination
          v-if="!loading && !error && events.length > 0"
          :page="page"
          :last-page="lastPage"
          @update="handlePageChange"
        />
      </div>
    </div>
  </section>
</template>
