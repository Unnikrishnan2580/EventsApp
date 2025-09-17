import { defineStore } from 'pinia'
import { StatusBar, Style } from '@capacitor/status-bar'

type ThemeMode = 'light' | 'dark'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    // final theme used by the app
    mode: (localStorage.getItem('theme') as ThemeMode) || 'light',
    // whether the user has manually overridden
    userSelected: !!localStorage.getItem('theme')
  }),
  actions: {
    /**
     * Apply a theme and persist if user chooses it.
     */
    setTheme(mode: ThemeMode, save = true) {
      this.mode = mode
      if (save) {
        this.userSelected = true
        localStorage.setItem('theme', mode)
      }
      document.documentElement.classList.toggle('ion-palette-dark', mode === 'dark')
      // Sync native status bar
      StatusBar.setStyle({
        style: mode === 'dark' ? Style.Light : Style.Dark
      })
    },

    /**
     * Called on app launch to decide which theme to use.
     * If the user has NOT chosen, use the system preference.
     */
    initTheme() {
      if (!this.userSelected) {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        this.mode = prefersDark ? 'dark' : 'light'
      }
      this.setTheme(this.mode, this.userSelected)
    }
  }
})
