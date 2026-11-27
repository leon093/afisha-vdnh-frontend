<script setup>
import { computed } from 'vue';
import { getMonthRange, getTodayRange, getWeekendRange } from '@/utils/date';

const props = defineProps({
  dateFrom: {
    type: String,
    default: '',
  },
  dateTo: {
    type: String,
    default: '',
  },
  now: {
    type: Date,
    default: () => new Date(),
  },
});

const emit = defineEmits(['update', 'reset-dates']);

const quickFilters = computed(() => [
  { key: 'today', label: 'Сегодня', range: getTodayRange(props.now) },
  { key: 'weekend', label: 'Выходные', range: getWeekendRange(props.now) },
  { key: 'month', label: 'Ближайший месяц', range: getMonthRange(props.now) },
]);

const activeQuick = computed(() => {
  const active = quickFilters.value.find(
    (filter) => filter.range.from === props.dateFrom && filter.range.to === props.dateTo,
  );

  return active?.key ?? '';
});

const hasDates = computed(() => Boolean(props.dateFrom || props.dateTo));

function applyQuick(filter) {
  emit('update', { ...filter.range, quick: filter.key });
}

function onFromChange(event) {
  const from = event.target.value;
  const to = props.dateTo && props.dateTo < from ? from : props.dateTo;
  emit('update', { from, to });
}

function onToChange(event) {
  const to = event.target.value;
  const from = props.dateFrom && props.dateFrom > to ? to : props.dateFrom;
  emit('update', { from, to });
}

function resetDates() {
  emit('reset-dates');
}
</script>

<template>
  <div class="mt-5 flex flex-col gap-4 border-t border-vdnh-border/70 pt-5 xl:flex-row xl:items-end xl:justify-between">
    <div class="flex flex-col gap-4 lg:flex-row lg:items-end">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-vdnh-muted">Дата</p>
        <div class="mt-3 flex flex-wrap gap-2">
          <button
            v-for="filter in quickFilters"
            :key="filter.key"
            type="button"
            class="focus-ring rounded-full px-3.5 py-2 text-xs font-semibold transition"
            :class="activeQuick === filter.key ? 'bg-vdnh-ink text-white' : 'border border-vdnh-border bg-white text-vdnh-ink hover:border-vdnh-red hover:text-vdnh-red'"
            @click="applyQuick(filter)"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <div class="flex flex-wrap items-end gap-2">
        <label class="flex flex-col gap-1 text-[11px] font-semibold text-vdnh-muted">
          С
          <input
            type="date"
            :value="dateFrom"
            class="focus-ring h-10 rounded-xl border border-vdnh-border bg-white px-3 text-sm font-medium text-vdnh-ink outline-none transition focus:border-vdnh-red"
            @change="onFromChange"
          />
        </label>
        <span class="pb-3 text-vdnh-muted">—</span>
        <label class="flex flex-col gap-1 text-[11px] font-semibold text-vdnh-muted">
          По
          <input
            type="date"
            :value="dateTo"
            class="focus-ring h-10 rounded-xl border border-vdnh-border bg-white px-3 text-sm font-medium text-vdnh-ink outline-none transition focus:border-vdnh-red"
            @change="onToChange"
          />
        </label>
      </div>
    </div>

    <button
      v-if="hasDates"
      type="button"
      class="focus-ring self-start rounded-full px-3 py-2 text-xs font-semibold text-vdnh-red transition hover:bg-vdnh-red-soft xl:self-auto"
      @click="resetDates"
    >
      Сбросить даты
    </button>
  </div>
</template>
