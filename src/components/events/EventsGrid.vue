<script setup>
import EventCard from '@/components/events/EventCard.vue';
import EventsSkeleton from '@/components/events/EventsSkeleton.vue';

defineProps({
  events: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
});
</script>

<template>
  <EventsSkeleton v-if="loading" />

  <div v-else class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3" aria-live="polite">
    <EventCard v-for="event in events" :key="event.id" :event="event" />
  </div>
</template>
