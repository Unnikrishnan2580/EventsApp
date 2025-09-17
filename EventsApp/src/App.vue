<template>
  <ion-app>
    <AppMenu /> 
    <ion-router-outlet id="main-content" />
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from '@ionic/vue'
import { watch } from 'vue'
import { StatusBar, Style } from '@capacitor/status-bar'
import { useThemeStore } from '@/stores/themeStore'   // Pinia theme store
import AppMenu from '@/components/AppMenu.vue'

// access the theme store
const store = useThemeStore()

// watch for theme changes and update the native StatusBar style
watch(
  () => store.mode,
  (mode) => {
    console.log('mode: ', mode)
    StatusBar.setStyle({
      // Light = white icons (for dark background), Dark = dark icons (for light background)
      style: mode === 'dark' ? Style.Dark : Style.Light
    })
  },
  { immediate: true } // run once on startup so status bar matches current theme
)
</script>
