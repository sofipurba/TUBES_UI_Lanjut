import { ref } from 'vue'
import { api } from '@/services/api'
import { generateRefNo } from '@/utils/format'

const messages = ref([])
const loading = ref(false)
const error = ref(null)

export function useMessages() {
  async function fetchMessages() {
    loading.value = true
    error.value = null
    try {
      const data = await api.getMessages()
      messages.value = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    } catch (err) {
      error.value = err
    } finally {
      loading.value = false
    }
  }

  async function sendMessage(form) {
    const payload = {
      ...form,
      refNo: generateRefNo(),
      createdAt: new Date().toISOString(),
    }
    const created = await api.createMessage(payload)
    messages.value.unshift(created)
    return created
  }

  async function deleteMessage(id) {
    await api.deleteMessage(id)
    messages.value = messages.value.filter((m) => String(m.id) !== String(id))
  }

  return { messages, loading, error, fetchMessages, sendMessage, deleteMessage }
}
