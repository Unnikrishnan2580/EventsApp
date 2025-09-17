<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Login</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <form @submit.prevent="handleLogin">
        <ion-item>
          <ion-label position="floating">Email</ion-label>
          <ion-input
            type="email"
            v-model="email"
            required
            autocomplete="email"
          />
        </ion-item>

        <ion-item>
          <ion-label position="floating">Password</ion-label>
          <ion-input
            type="password"
            v-model="password"
            required
            autocomplete="current-password"
          />
        </ion-item>

        <ion-button
          expand="block"
          type="submit"
          class="ion-margin-top"
          :disabled="loading"
        >
          {{ loading ? 'Signing in…' : 'Login' }}
        </ion-button>
      </form>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton
} from '@ionic/vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  try {
    // Replace with real authentication logic
    if (email.value && password.value) {
      // Example: await api.login(email.value, password.value)
      router.replace('/tabs/home') // navigate to your home page
    } else {
      console.error('Email and password are required')
    }
  } catch (err) {
    console.error('Login failed', err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
ion-item {
  margin-bottom: 12px;
}
</style>
