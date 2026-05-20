<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
</script>

<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>Home</v-card-title>
          <v-card-text>
            <p class="text-body-1 mb-4">
              Лічильник із Pinia: <strong>{{ counter.count }}</strong>
              (×2 = {{ counter.doubled }})
            </p>
            <v-btn color="primary" prepend-icon="mdi-plus" @click="counter.increment">
              Increment
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
