<template>
  <ion-button @click="toggle">
    <ion-icon
      :icon="store.mode === 'dark' ? sunny : moon"
      slot="end"
      size="large"
    />
  </ion-button>
</template>

<script setup lang="ts">
import { IonButton, IonIcon } from '@ionic/vue'
import { sunny, moon } from 'ionicons/icons'
import { useThemeStore } from '@/stores/themeStore'

const store = useThemeStore()

/**
 * Toggle between light and dark themes
 * and persist the user’s choice.
 */
function toggle() {
  const newMode = store.mode === 'dark' ? 'light' : 'dark'
  // save = true so it overrides system preference
  store.setTheme(newMode, true)
}
</script>

<style scoped>
ion-icon {
  cursor: pointer;
}
</style>
