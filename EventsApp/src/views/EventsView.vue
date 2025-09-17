<template>
  <ion-page id="main-content">
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button />
        </ion-buttons>
        <ion-title>Events</ion-title>
        <ion-buttons slot="end">
          <ThemeToggle />
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">      
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">

  import { 
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
    IonButtons, IonMenuButton
  } from '@ionic/vue';
  
  import ThemeToggle from '@/components/ThemeToggle.vue'

</script>

<style scoped>
</style>
