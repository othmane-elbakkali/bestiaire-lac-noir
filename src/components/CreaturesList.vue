<script setup>
import { storeToRefs } from 'pinia'
import CreatureCard from './CreatureCard.vue'
import { useBestiaryStore } from '@/stores/bestiary'

const { creatures, creaturesCount } = storeToRefs(useBestiaryStore())
</script>

<template>
  <div>
    <!-- Titre de la liste, avec le nombre de créatures calculé par le store -->
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        {{ creaturesCount }} {{ creaturesCount > 1 ? 'créatures' : 'créature' }} à l'affiche
      </p>
    </div>

    <!-- Une carte par créature. La seule donnée transmise à la carte : la créature elle-même. -->
    <div class="grid gap-8 sm:grid-cols-2">
      <CreatureCard v-for="creature in creatures" :key="creature.id" :creature="creature" />
    </div>
  </div>
</template>
