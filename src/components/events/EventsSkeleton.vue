<template>
  <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
    <div
      v-for="index in 6"
      :key="index"
      class="overflow-hidden rounded-2xl border border-vdnh-border/80 bg-white shadow-sm"
    >
      <div class="h-[215px] animate-pulse bg-vdnh-border/70" />
      <div class="space-y-3 p-5">
        <div class="h-3 w-24 animate-pulse rounded bg-vdnh-border/70" />
        <div class="h-5 w-full animate-pulse rounded bg-vdnh-border/70" />
        <div class="h-5 w-4/5 animate-pulse rounded bg-vdnh-border/70" />
        <div class="h-4 w-2/3 animate-pulse rounded bg-vdnh-border/50" />
        <div class="flex items-center justify-between border-t border-vdnh-border/60 pt-4">
          <div class="h-4 w-20 animate-pulse rounded bg-vdnh-border/70" />
          <div class="h-4 w-16 animate-pulse rounded bg-vdnh-border/50" />
        </div>
      </div>
    </div>
  </div>
</template>
