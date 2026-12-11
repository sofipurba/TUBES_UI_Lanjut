<script setup>
import ProjectRow from './ProjectRow.vue'
defineProps({
  projects: { type: Array, required: true },
  getMember: { type: Function, required: true },
})
defineEmits(['open'])
</script>

<template>
  <div class="list">
    <ProjectRow
      v-for="p in projects"
      :key="p.id"
      :project="p"
      :member="getMember(p.memberId)"
      @open="$emit('open', $event)"
    />
  </div>
</template>

<style scoped>
.list {
  display: grid;
  gap: var(--space-3);
}
</style>
