<script setup>
import { storeToRefs } from 'pinia'
import CreatureCard from './CreatureCard.vue'
import { useBestiaryStore } from '@/stores/bestiary'

const { creatures } = storeToRefs(useBestiaryStore())
</script>

<template>
  <div class="grid gap-8 sm:grid-cols-2">
    <CreatureCard v-for="creature in creatures" :key="creature.id" :creature="creature" />
  </div>
</template>
