import { onUnmounted, ref } from 'vue';
import { fetchCategories } from '@/api/client';

export function useCategories() {
  const categories = ref([]);
  const loading = ref(false);
  const error = ref(null);
  let controller = null;

  async function load() {
    controller?.abort();

    const current = new AbortController();
    controller = current;
    loading.value = true;
    error.value = null;

    try {
      const response = await fetchCategories({ signal: current.signal });
      categories.value = response.data ?? [];
    } catch (requestError) {
      if (requestError.name === 'AbortError') {
        return;
      }

      error.value = requestError;
    } finally {
      if (controller === current) {
        loading.value = false;
      }
    }
  }

  onUnmounted(() => controller?.abort());

  return { categories, loading, error, load };
}
