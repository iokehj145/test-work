<script setup lang="ts">
import Task from './Task';
const props = defineProps<{
  task: Task
}>()
</script>

<template>
  <p 
    aria-label="Task text"
    class="relative transition-all duration-300"
    :class="props.task.done ? 'text-white/50': 'text-white'"
  >
    {{ props.task.text }}
    
    <span 
      class="absolute left-0 top-[55%] h-0.5 bg-linear-to-r from-cyan-400 to-blue-500 
             transition-all duration-100 ease-out"
      :class="props.task.done ? 'w-full' : 'w-0'"
    ></span>
  </p>
</template>