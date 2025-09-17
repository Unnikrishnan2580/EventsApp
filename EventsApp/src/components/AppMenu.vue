<template>

  <ion-menu content-id="main-content" menu-id="main-menu" side="start">
    <ion-content>
      
      <div class="user-info" @click="goToProfile">
        <ion-avatar class="user-avatar">
          <img src="https://i.pravatar.cc/150?img=2" alt="User Avatar" />
        </ion-avatar>
        <h2 class="user-name">Unnikrishnan P</h2>
        <p class="user-email">unnikrishnanp92@gmail.com</p>
      </div>
      
      <ion-list lines="none">

        <ion-menu-toggle>
          <ion-item router-link="/" detail>
            <ion-icon slot="start" :icon="globe" style="color: var(--app-icon-color)" />
            <ion-label>Events</ion-label>
          </ion-item>
        </ion-menu-toggle>

        <ion-menu-toggle>
          <ion-item router-link="/tabs/bookmarks" detail>
            <ion-icon slot="start" :icon="bookmarks" style="color: var(--app-icon-color)" />
            <ion-label>Bookmarks</ion-label>
          </ion-item>
        </ion-menu-toggle>

        <ion-menu-toggle>
          <ion-item router-link="/tabs/profile" detail>
            <ion-icon slot="start" :icon="personCircleOutline" style="color: var(--app-icon-color)" />
            <ion-label>Profile</ion-label>
          </ion-item>
        </ion-menu-toggle>

        <ion-menu-toggle>
          <ion-item button @click="logOut">
            <ion-icon slot="start" :icon="logOutOutline" style="color: var(--app-icon-color)" />
            <ion-label>Logout</ion-label>
          </ion-item>
        </ion-menu-toggle>

      </ion-list>

    </ion-content>
  </ion-menu>
  
</template>

<script setup lang="ts">

  import {
    IonMenu,
    IonList,
    IonItem,
    IonIcon,
    IonLabel,
    IonAvatar,
    IonContent,
    IonMenuToggle
  } from '@ionic/vue'
  import {  
    globe,
    bookmarks,
    logOutOutline, 
    personCircleOutline, 
  } from 'ionicons/icons'
  import { onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  const router = useRouter()

  /**
   * onMounter
   * * Load the required data or runs the tasks required to be completed before the view gets loaded
   */
  onMounted(() => {
  })

  /**
   * logOut
   * * Method to take user back to Login page and clear all the user related data
   */
  function logOut() {
    router.replace('/login')
  }

  /**
   * goToProfile
   * Loads the profile page
   */
  function goToProfile() {
    router.push('/tabs/profile')
  }

</script>

<!-- CSS styles used with the page -->
<style scoped>

  .user-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding-top: 25%;
  }

  .user-avatar {
    width: 80px;
    height: 80px;
    margin-bottom: 12px;
  }

  .user-name {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--ion-text-color);
  }

  .user-email {
    margin: 4px 0 0;
    font-size: 0.9rem;
    color: var(--ion-color-medium);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
