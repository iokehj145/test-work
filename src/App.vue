<script setup lang="ts">
import { useToDo } from './store'
import Header from './components/Header.vue'
import Checkbox from './components/Checkbox.vue'
import AddTask from './components/AddTask.vue'
import Text from './components/Text.vue'
import Glassmorphism from './components/Glassmorphism.vue'
import DeleteButton from './components/DeleteButton.vue'

const tasks = useToDo()
</script>

<template>
  <div class="flex flex-col justify-center items-center min-h-[95vh] px-4">
    <Glassmorphism 
      class="rounded-full p-4 sm:p-6 w-full sm:w-2/3 lg:w-1/2 xl:w-1/3 
             flex-none m-4 sm:m-6 text-center 
             outline-cyan-500 hover:outline-1 transition-outline duration-500"
    >
      <Header />
    </Glassmorphism>
    
    <Glassmorphism 
      class="rounded-lg bg-white/20 p-6 sm:p-8 md:p-12 
             w-full sm:w-4/5 md:w-3/4 lg:w-2/3 xl:w-1/2 
             flex-1 overflow-y-auto"
    >
      <AddTask />
      
      <li 
        class="text-base sm:text-xl md:text-2xl 
               flex items-center min-h-10 sm:h-10 py-2 sm:py-0
               group"
        v-for="(task, i) in tasks.getToDoList"
        :key="i"
        :data-testid="`task-item-${i}`"
      >
        <Checkbox 
          :checked="task.done" 
          @click="tasks.turnTask(i)"
        />
        <Text :task="task" />
        <DeleteButton @click="tasks.removeTask(i)" />
      </li>
    </Glassmorphism>
  </div>
</template>