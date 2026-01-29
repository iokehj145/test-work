<script setup lang="ts">
const props = defineProps<{
  checked: boolean
}>()

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()
</script>

<template>
  <label class="relative inline-flex items-center cursor-pointer">
    <input 
      type="checkbox"
      :checked="props.checked"
      @click="emit('click', $event)"
      class="sr-only peer"
      :aria-label="`Toggle task ${props.checked ? 'completed' : 'incomplete'}`"
    />
    
    <!-- Custom Checkbox -->
    <div 
      class="relative w-5 h-5 rounded border-2 border-white/50 
             bg-white/10 backdrop-blur-sm
             peer-checked:bg-linear-to-br peer-checked:from-cyan-400 peer-checked:to-blue-500
             peer-checked:border-cyan-400 peer-checked:shadow-lg peer-checked:shadow-cyan-400/30
             group-hover:border-white/80 group-hover:scale-110
             transition-all duration-300
             flex items-center justify-center mr-3"
    >
      <!-- Checkmark -->
      <svg 
        v-show="props.checked"
        class="w-3 h-3 text-white animate-check"
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          stroke-width="4" 
          d="M5 13l4 4L19 7"
        />
      </svg>
    </div>
  </label>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

@keyframes check {
  0% {
    transform: scale(0) rotate(-45deg);
    opacity: 0;
  }
  50% {
    transform: scale(1.3) rotate(5deg);
  }
  100% {
    transform: scale(1) rotate(0deg);
    opacity: 1;
  }
}

.animate-check {
  animation: check 0.25s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
</style>