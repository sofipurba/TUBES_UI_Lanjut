import { ref, watch } from 'vue'

const STORAGE_KEY = 'kubikel-theme'

function readStoredTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

const theme = ref(readStoredTheme())

// Side effect dipisahkan dengan watch (Modul 4): setiap perubahan tema
// otomatis diterapkan ke <html> dan disimpan ke localStorage.
watch(
  theme,
  (value) => {
    document.documentElement.dataset.theme = value
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      /* penyimpanan bisa ditolak di mode privat; tema tetap jalan */
    }
  },
  { immediate: true },
)

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  return { theme, toggleTheme }
}
