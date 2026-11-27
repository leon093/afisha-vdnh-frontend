<script setup>
const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
  type: {
    type: String,
    default: 'button',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const variants = {
  primary: 'bg-vdnh-red text-white hover:bg-vdnh-red-dark',
  outline: 'border border-vdnh-border bg-white text-vdnh-ink hover:border-vdnh-red hover:text-vdnh-red',
  ghost: 'text-vdnh-red hover:bg-vdnh-red-soft',
};
</script>

<template>
  <button
    :type="props.type"
    :disabled="props.disabled"
    class="focus-ring inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50"
    :class="variants[props.variant] || variants.primary"
  >
    <slot />
  </button>
</template>
