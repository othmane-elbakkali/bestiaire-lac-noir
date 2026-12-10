<script setup>
import CreatureCard from './CreatureCard.vue'
import { useBestiaryStore } from '@/stores/bestiary'

// Première utilisation du store : Pinia le crée à ce moment-là.
// Au commit 8, la liste lira ses créatures dans le store au lieu du tableau ci-dessous.
useBestiaryStore()

const creatures = [
  {
    id: 1,
    nom: 'La Chose des roseaux',
    type: 'Marais',
    pv: 40,
    atk: 12,
    def: 6,
    legende: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.",
    favori: true,
    rotation: '-rotate-1',
  },
  {
    id: 2,
    nom: 'Le Veilleur du phare',
    type: 'Spectre',
    pv: 55,
    atk: 18,
    def: 4,
    legende: "Son faisceau balaie le lac. Il cherche quelqu'un.",
    favori: true,
    rotation: 'rotate-1',
  },
  {
    id: 3,
    nom: "L'Écailleux du lac noir",
    type: 'Lac',
    pv: 80,
    atk: 25,
    def: 15,
    legende: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs.",
    favori: false,
    rotation: '-rotate-1',
  },
  {
    id: 4,
    nom: 'La Momie du grenier',
    type: 'Spectre',
    pv: 35,
    atk: 15,
    def: 20,
    legende: 'Enroulée de bandelettes, elle attend dans la poussière.',
    favori: false,
    rotation: 'rotate-1',
  },
  {
    id: 5,
    nom: 'Le Loup-garou du brouillard',
    type: 'Bête',
    pv: 120,
    atk: 22,
    def: 18,
    legende: "On l'entend hurler quand la brume monte du marais.",
    favori: false,
    rotation: '-rotate-1',
  },
  {
    id: 6,
    nom: 'Le Savant maudit',
    type: 'Savant',
    pv: 70,
    atk: 30,
    def: 10,
    legende: 'Il voulait réveiller les morts. Il a réveillé pire.',
    favori: false,
    rotation: 'rotate-1',
  },
]
</script>

<template>
  <div class="grid gap-8 sm:grid-cols-2">
    <CreatureCard v-for="creature in creatures" :key="creature.id" :creature="creature" />
  </div>
</template>
