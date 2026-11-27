import { onMounted, onUnmounted, ref } from 'vue';

export function useNow(interval = 60_000) {
  const now = ref(new Date());
  let timer = null;

  onMounted(() => {
    timer = window.setInterval(() => {
      now.value = new Date();
    }, interval);
  });

  onUnmounted(() => {
    if (timer) {
      window.clearInterval(timer);
    }
  });

  return now;
}
