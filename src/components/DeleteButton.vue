<script setup lang="ts">
const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()
</script>

<template>
  <button
    @click="emit('click', $event)"
    class="ml-auto p-2 rounded-full border-2 lg:border-transparent
           border-red-400 group-hover:bg-red-500/20 group-hover:shadow-lg group-hover:shadow-red-400/30
           group transition-all duration-300 lg:opacity-0 group-hover:opacity-100
           focus:opacity-100 cursor-pointer"
    aria-label="Delete task"
  >
    <svg
      class="w-5 h-5 text-white/50 group-hover:text-red-400 group-hover:scale-110
             transition-all duration-300"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path 
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
      />
    </svg>
  </button>
</template>