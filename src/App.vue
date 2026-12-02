<script setup>
import { useTheme } from '@/composables/useTheme'

// Memanggil useTheme sekali di root agar atribut data-theme langsung terpasang.
useTheme()
</script>

<template>
  <RouterView />
</template>
