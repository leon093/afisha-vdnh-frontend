import { onUnmounted, ref } from 'vue';
import { fetchEvents } from '@/api/client';

export function useEvents() {
  const events = ref([]);
  const meta = ref(null);
  const loading = ref(false);
  const error = ref(null);
  let controller = null;

  async function load(params = {}) {
    controller?.abort();

    const current = new AbortController();
    controller = current;
    loading.value = true;
    error.value = null;

    try {
      const response = await fetchEvents({ ...params, signal: current.signal });
      events.value = response.data ?? [];
      meta.value = response.meta ?? null;
    } catch (requestError) {
      if (requestError.name === 'AbortError') {
        return;
      }

      error.value = requestError;
      events.value = [];
      meta.value = null;
    } finally {
      if (controller === current) {
        loading.value = false;
      }
    }
  }

  onUnmounted(() => controller?.abort());

  return { events, meta, loading, error, load };
}
