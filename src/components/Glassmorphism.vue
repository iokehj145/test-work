<script setup lang="ts">
const props = defineProps({
    class: {
        type: String,
        default: ''
    }
})
</script>

<template>
    <div class="border-2 border-solid shadow-2xl backdrop-filter backdrop-blur-sm border-white/50" :class="props.class">
        <slot />
    </div>
</template>