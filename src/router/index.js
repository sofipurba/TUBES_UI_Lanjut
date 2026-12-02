import { createRouter, createWebHistory } from 'vue-router'
import PublicLayout from '@/layouts/PublicLayout.vue'
import { site } from '@/config/site'

/**
 * Peta situs (Modul 1):
 *   Lobi (/) ─┬─ Ruang Tim (/tim) ── Meja anggota (/tim/:id)
 *             ├─ Arsip Proyek (/proyek) ── Dokumen proyek (/proyek/:id)
 *             ├─ Resepsionis (/kontak)
 *             └─ Ruang Server (/admin) ─┬─ Ringkasan
 *                                       ├─ Kelola Proyek (/admin/proyek)
 *                                       └─ Kotak Masuk (/admin/pesan)
 */
const routes = [
  {
    path: '/',
    component: PublicLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('@/views/HomeView.vue'),
        meta: { title: 'Lobi', crumb: 'Lobi' },
      },
      {
        path: 'tim',
        name: 'team',
        component: () => import('@/views/TeamView.vue'),
        meta: { title: 'Ruang Tim', crumb: 'Ruang Tim' },
      },
      {
        path: 'tim/:id',
        name: 'member',
        component: () => import('@/views/MemberView.vue'),
        meta: { title: 'Meja Anggota', crumb: 'Meja Anggota', parent: 'team' },
      },
      {
        path: 'proyek',
        name: 'projects',
        component: () => import('@/views/ProjectsView.vue'),
        meta: { title: 'Arsip Proyek', crumb: 'Arsip Proyek' },
      },
      {
        path: 'proyek/:id',
        name: 'project-detail',
        component: () => import('@/views/ProjectDetailView.vue'),
        meta: { title: 'Dokumen Proyek', crumb: 'Dokumen', parent: 'projects' },
      },
      {
        path: 'kontak',
        name: 'contact',
        component: () => import('@/views/ContactView.vue'),
        meta: { title: 'Resepsionis', crumb: 'Resepsionis' },
      },
    ],
  },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    children: [
      {
        path: '',
        name: 'admin',
        component: () => import('@/views/admin/AdminDashboardView.vue'),
        meta: { title: 'Ruang Server' },
      },
      {
        path: 'proyek',
        name: 'admin-projects',
        component: () => import('@/views/admin/AdminProjectsView.vue'),
        meta: { title: 'Kelola Proyek' },
      },
      {
        path: 'pesan',
        name: 'admin-inbox',
        component: () => import('@/views/admin/AdminInboxView.vue'),
        meta: { title: 'Kotak Masuk' },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    component: PublicLayout,
    children: [
      {
        path: '',
        name: 'not-found',
        component: () => import('@/views/NotFoundView.vue'),
        meta: { title: 'Ruangan tidak ditemukan', crumb: 'Tidak ditemukan' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Modul 5: setiap pindah halaman, pandangan kembali ke atas (kecuali tombol back/forward)
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} — ${site.name}` : site.name
})

export default router
