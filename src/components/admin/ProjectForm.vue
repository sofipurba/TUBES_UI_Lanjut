<script setup>
import { reactive, ref } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import { validateProject, isValid } from '@/utils/validation'
import { splitList } from '@/utils/format'

defineProps({
  members: { type: Array, required: true },
  saving: { type: Boolean, default: false },
})
const emit = defineEmits(['submit'])

const empty = {
  title: '',
  memberId: '',
  category: '',
  year: new Date().getFullYear(),
  summary: '',
  tech: '',
  background: '',
  features: '',
  featured: false,
}
const form = reactive({ ...empty })
const errors = ref({})

function onSubmit() {
  errors.value = validateProject(form)
  if (!isValid(errors.value)) return
  emit('submit', {
    title: form.title.trim(),
    memberId: String(form.memberId),
    category: form.category.trim(),
    year: Number(form.year),
    summary: form.summary.trim(),
    tech: splitList(form.tech),
    background: form.background.trim(),
    goals: [],
    features: splitList(form.features),
    contribution: '',
    learnings: [],
    outcome: '',
    gallery: [],
    context: '',
    demoUrl: '',
    repoUrl: '',
    featured: form.featured,
    isDummy: false,
  })
}

function reset() {
  Object.assign(form, empty)
  errors.value = {}
}
defineExpose({ reset })
</script>

<template>
  <form class="form" novalidate @submit.prevent="onSubmit">
    <div :class="['field', 'span-2', { 'has-error': errors.title }]">
      <label for="pf-title">Judul proyek</label>
      <input id="pf-title" v-model="form.title" type="text" />
      <p v-if="errors.title" class="field-error">{{ errors.title }}</p>
    </div>
    <div :class="['field', { 'has-error': errors.memberId }]">
      <label for="pf-member">Pemilik</label>
      <select id="pf-member" v-model="form.memberId">
        <option value="" disabled>Pilih anggota</option>
        <option v-for="m in members" :key="m.id" :value="m.id">{{ m.name }}</option>
      </select>
      <p v-if="errors.memberId" class="field-error">{{ errors.memberId }}</p>
    </div>
    <div :class="['field', { 'has-error': errors.category }]">
      <label for="pf-cat">Kategori</label>
      <input id="pf-cat" v-model="form.category" list="pf-cat-list" type="text" />
      <datalist id="pf-cat-list">
        <option>Aplikasi Web</option><option>UI/UX</option><option>Data &amp; BI</option>
        <option>Basis Data</option><option>Analisis Sistem</option>
      </datalist>
      <p v-if="errors.category" class="field-error">{{ errors.category }}</p>
    </div>
    <div :class="['field', { 'has-error': errors.year }]">
      <label for="pf-year">Tahun</label>
      <input id="pf-year" v-model="form.year" type="number" min="2015" max="2030" />
      <p v-if="errors.year" class="field-error">{{ errors.year }}</p>
    </div>
    <div class="field">
      <label for="pf-tech">Teknologi</label>
      <input id="pf-tech" v-model="form.tech" type="text" placeholder="Vue.js, MySQL, Figma" />
      <p class="field-hint">Pisahkan dengan koma.</p>
    </div>
    <div :class="['field', 'span-2', { 'has-error': errors.summary }]">
      <label for="pf-summary">Ringkasan</label>
      <input id="pf-summary" v-model="form.summary" type="text" maxlength="200" />
      <p v-if="errors.summary" class="field-error">{{ errors.summary }}</p>
      <p v-else class="field-hint">{{ form.summary.length }}/160 karakter.</p>
    </div>
    <div class="field span-2">
      <label for="pf-bg">Latar belakang</label>
      <textarea id="pf-bg" v-model="form.background" rows="3"></textarea>
    </div>
    <div class="field span-2">
      <label for="pf-feat">Fitur utama</label>
      <input id="pf-feat" v-model="form.features" type="text" placeholder="Login, Laporan, Notifikasi" />
      <p class="field-hint">Pisahkan dengan koma.</p>
    </div>
    <label class="check span-2">
      <input v-model="form.featured" type="checkbox" /> Tampilkan di proyek pilihan pada lobi
    </label>
    <div class="actions span-2">
      <AppButton variant="secondary" :disabled="saving" @click="reset">Kosongkan form</AppButton>
      <AppButton type="submit" :loading="saving">{{ saving ? 'Menyimpan…' : 'Simpan proyek' }}</AppButton>
    </div>
  </form>
</template>

<style scoped>
.form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5) var(--space-5);
  padding: var(--space-8);
  background: var(--c-paper);
  box-shadow: var(--shadow-paper);
  max-width: 820px;
}
.span-2 {
  grid-column: 1 / -1;
}
.check {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
  padding-top: var(--space-5);
  border-top: 1px solid var(--c-line);
}
@media (max-width: 640px) {
  .form {
    grid-template-columns: 1fr;
    padding: var(--space-5);
  }
}
</style>
