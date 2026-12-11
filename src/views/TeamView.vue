<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import MemberIdCard from '@/components/member/MemberIdCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import StateError from '@/components/ui/StateError.vue'
import StateEmpty from '@/components/ui/StateEmpty.vue'
import { useMembers } from '@/composables/useMembers'
import { useProjects } from '@/composables/useProjects'

const router = useRouter()
const { members, loading, loaded, error, fetchMembers } = useMembers()
const { countByMember, fetchProjects } = useProjects()

onMounted(() => {
  fetchMembers()
  fetchProjects()
})
</script>

<template>
  <section class="section container">
    <header class="intro">
      <h1>Ruang tim</h1>
      <p class="lead">
        Dua orang, dua meja, latar yang sama: Sistem Informasi. Pilih salah satu kartu untuk melihat isi
        mejanya.
      </p>
    </header>

    <div v-if="loading || !loaded" class="people" aria-busy="true">
      <div v-for="n in 2" :key="n" class="skeleton person-skeleton"></div>
    </div>
    <StateError v-else-if="error" :message="error.message" @retry="fetchMembers({ force: true })" />
    <StateEmpty
      v-else-if="members.length === 0"
      title="Belum ada anggota terdaftar"
      message="Tambahkan data anggota di resource members pada API."
    />
    <div v-else class="people">
      <article v-for="member in members" :key="member.id" class="person">
        <MemberIdCard :member="member" :project-count="countByMember[String(member.id)] || 0" />
        <div class="person-text">
          <p>{{ member.bio }}</p>
          <ul class="skills" aria-label="Keahlian">
            <li v-for="s in member.skills" :key="s">{{ s }}</li>
          </ul>
          <AppButton @click="router.push({ name: 'member', params: { id: member.id } })">
            Masuk ke meja {{ member.name }}
          </AppButton>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.intro {
  margin-bottom: var(--space-10);
}
.people {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-12);
}
.person {
  display: grid;
  gap: var(--space-8);
  align-content: start;
}
.person-skeleton {
  height: 520px;
}
.skills {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  list-style: none;
  padding: 0;
  margin: 0 0 var(--space-6);
}
.skills li {
  padding: 3px 12px;
  border-radius: var(--radius-pill);
  background: var(--c-partition-soft);
  font-size: var(--fs-sm);
}
@media (max-width: 760px) {
  .people {
    grid-template-columns: 1fr;
  }
}
</style>
