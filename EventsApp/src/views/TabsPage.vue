<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="tab1" href="/tabs/events">
          <ion-icon aria-hidden="true" :icon="globe" />
          <ion-label>Events</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab2" href="/tabs/bookmarks">
          <ion-icon aria-hidden="true" :icon="bookmarks" />
          <ion-label>Bookmarks</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab3" href="/tabs/profile">
          <ion-icon aria-hidden="true" :icon="personCircle" />
          <ion-label>Profile</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { IonTabBar, IonTabButton, IonTabs, IonLabel, IonIcon, IonPage, IonRouterOutlet } from '@ionic/vue';
import { bookmarks, globe, personCircle } from 'ionicons/icons';
</script>
