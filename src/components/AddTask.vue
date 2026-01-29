<script setup lang="ts">
import { ref } from 'vue'
import { useToDo } from '../store'

const tasks = useToDo()
const newTask = ref('')

const handleClick = () => {
  tasks.addTask(newTask.value)
  newTask.value = ''
}
</script>

<template>
  <div class="flex gap-3 mb-6">
    <input
      id="text of the next task"
      type="text" 
      placeholder="Add task"
      aria-label="Type text to add a new task"
      v-model="newTask"
      class="w-full px-4 py-2 sm:py-3 shadow-md backdrop-filter backdrop-blur-sm border-2 rounded-full border-white/50 
             hover:shadow-cyan-400/50 focus:outline-none focus:border-cyan-500 text-base sm:text-lg md:text-xl 
             text-center text-white hover:placeholder:text-cyan-500 transition-all duration-500 hover:scale-101"
    />
    <button
      aria-label="Add task"
      @click="handleClick"
      :disabled="!newTask.trim()"
      class="px-4 py-2 w-1/12 shadow-sm backdrop-filter backdrop-blur-sm disabled:opacity-40 disabled:hover:bg-transparent
             disabled:cursor-not-allowed border-2 rounded-full border-white/50 group 
             hover:bg-cyan-500/30 hover:shadow-cyan-400/50 transition-all duration-500"
    >
      <svg 
        class="w-3 h-6 lg:w-full lg:h-full text-white group-hover:scale-150 transition-transform duration-300" 
        fill="none"
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          stroke-width="2" 
          d="M12 4v16m8-8H4"
        />
      </svg>
    </button>
  </div>
</template>