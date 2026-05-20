<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <v-app>
    <v-app-bar color="primary" density="comfortable">
      <v-app-bar-title class="app-title">Pet Project</v-app-bar-title>
      <template #append>
        <v-btn :to="{ name: 'home' }" variant="text">Home</v-btn>
        <v-btn :to="{ name: 'about' }" variant="text">About</v-btn>
      </template>
    </v-app-bar>
    <v-main>
      <RouterView />
    </v-main>
  </v-app>
</template>

<style lang="scss" scoped>
.app-title {
  letter-spacing: 0.5px;
}
</style>
