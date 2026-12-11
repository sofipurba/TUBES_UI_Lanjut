/**
 * Menyaring daftar proyek berdasarkan kata kunci, kategori, dan anggota.
 * Fungsi murni (tanpa state) sehingga mudah diuji dengan unit test.
 */
export function filterProjects(projects, { query = '', category = 'Semua', memberId = 'all' } = {}) {
  const keyword = query.trim().toLowerCase()

  return projects.filter((project) => {
    const matchesMember = memberId === 'all' || String(project.memberId) === String(memberId)
    const matchesCategory = category === 'Semua' || project.category === category
    const haystack = [project.title, project.summary, project.category, ...(project.tech || [])]
      .join(' ')
      .toLowerCase()
    const matchesQuery = keyword === '' || haystack.includes(keyword)
    return matchesMember && matchesCategory && matchesQuery
  })
}

export function sortProjects(projects, order = 'newest') {
  const copy = [...projects]
  if (order === 'oldest') return copy.sort((a, b) => a.year - b.year)
  if (order === 'title') return copy.sort((a, b) => a.title.localeCompare(b.title, 'id'))
  return copy.sort((a, b) => b.year - a.year)
}
