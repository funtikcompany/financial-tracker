<template>
    <v-app-bar color="primary" density="comfortable">
        <v-app-bar-title class="app-title">Pet Project</v-app-bar-title>
        <template #append>
            <v-btn :to="{ name: 'home' }" variant="text">Home</v-btn>
            <v-btn :to="{ name: 'about' }" variant="text">About</v-btn>
            <v-btn :to="{ name: 'login' }" variant="text">Login</v-btn>
        </template>
    </v-app-bar>
</template>   
<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useRouter } from 'vue-router'

</script>