import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'bestiaire-v1'

const STARTING_CREATURES = [
  {
    id: 1,
    nom: 'La Chose des roseaux',
    type: 'Marais',
    pv: 40,
    atk: 12,
    def: 6,
    legende: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.",
    isFavorite: false,
  },
  {
    id: 2,
    nom: 'Le Veilleur du phare',
    type: 'Spectre',
    pv: 55,
    atk: 18,
    def: 4,
    legende: "Son faisceau balaie le lac. Il cherche quelqu'un.",
    isFavorite: false,
  },
  {
    id: 3,
    nom: "L'Écailleux du lac noir",
    type: 'Lac',
    pv: 80,
    atk: 25,
    def: 15,
    legende: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs.",
    isFavorite: false,
  },
  {
    id: 4,
    nom: 'La Momie du grenier',
    type: 'Spectre',
    pv: 35,
    atk: 15,
    def: 20,
    legende: 'Enroulée de bandelettes, elle attend dans la poussière.',
    isFavorite: false,
  },
  {
    id: 5,
    nom: 'Le Loup-garou du brouillard',
    type: 'Bête',
    pv: 120,
    atk: 22,
    def: 18,
    legende: "On l'entend hurler quand la brume monte du marais.",
    isFavorite: false,
  },
  {
    id: 6,
    nom: 'Le Savant maudit',
    type: 'Savant',
    pv: 70,
    atk: 30,
    def: 10,
    legende: 'Il voulait réveiller les morts. Il a réveillé pire.',
    isFavorite: false,
  },
]

function isValidCreature(c) {
  return (
    typeof c === 'object' &&
    c !== null &&
    typeof c.id === 'number' &&
    typeof c.nom === 'string' &&
    typeof c.type === 'string' &&
    typeof c.pv === 'number' &&
    typeof c.atk === 'number' &&
    typeof c.def === 'number' &&
    typeof c.legende === 'string' &&
    typeof c.isFavorite === 'boolean'
  )
}

function loadSavedCreatures() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (Array.isArray(saved) && saved.every(isValidCreature)) {
      return saved
    }
  } catch {}
  return null
}

export const useBestiaryStore = defineStore('bestiary', () => {
  const creatures = ref([])

  function reset() {
    creatures.value = structuredClone(STARTING_CREATURES)
  }

  const saved = loadSavedCreatures()
  if (saved) {
    creatures.value = saved
  } else {
    reset()
  }

  watch(
    creatures,
    (value) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    },
    { deep: true },
  )

  // Nombre de créatures à l'affiche
  const creaturesCount = computed(() => creatures.value.length)

  // Les créatures mises en favori
  const favorites = computed(() => creatures.value.filter((c) => c.isFavorite))
  const favoritesCount = computed(() => favorites.value.length)

  // reduce additionne en partant de 0 : sans favori, le total vaut 0
  const totalHp = computed(() => favorites.value.reduce((sum, c) => sum + c.pv, 0))
  const totalAttack = computed(() => favorites.value.reduce((sum, c) => sum + c.atk, 0))

  // la moyenne vaut 0 s'il n'y a aucun favori (sinon 0 / 0 donnerait NaN)
  const averageAttack = computed(() =>
    favoritesCount.value === 0 ? 0 : totalAttack.value / favoritesCount.value,
  )

  // Ajoute ou retire des favoris
  function toggleFavorite(id) {
    const creature = creatures.value.find((c) => c.id === id)
    if (creature) creature.isFavorite = !creature.isFavorite
  }

  // Bannit : fabrique une nouvelle liste sans cette créature et remplace l'ancienne
  function remove(id) {
    creatures.value = creatures.value.filter((c) => c.id !== id)
  }

  // Invoque : ajoute une nouvelle créature, jamais en favori au départ.
  // Identifiant = plus grand id existant + 1 : deux créatures n'ont jamais le même id.
  function add(creature) {
    const nextId = creatures.value.reduce((max, c) => Math.max(max, c.id), 0) + 1
    creatures.value.push({ ...creature, id: nextId, isFavorite: false })
  }

  return {
    creatures,
    creaturesCount,
    favorites,
    favoritesCount,
    totalHp,
    totalAttack,
    averageAttack,
    toggleFavorite,
    remove,
    add,
    reset,
  }
})
