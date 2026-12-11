<script setup>
import ProjectCard from './ProjectCard.vue'
defineProps({
  projects: { type: Array, required: true },
  getMember: { type: Function, required: true },
})
defineEmits(['open'])
</script>

<template>
  <div class="grid-auto">
    <ProjectCard
      v-for="p in projects"
      :key="p.id"
      :project="p"
      :member="getMember(p.memberId)"
      @open="$emit('open', $event)"
    />
  </div>
</template>
